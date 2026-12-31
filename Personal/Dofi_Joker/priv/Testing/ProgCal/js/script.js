const MONTHS = ["Jan", "Feb", "Mar", "Apr", "May", "Jun", "Jul", "Aug", "Sep", "Oct", "Nov", "Dec"];
const STORAGE_KEY = "progcal-data";
const $ = (id) => document.getElementById(id);

// The first three categories appear in the bar, "extra" ones live under More
const defaults = {
  categories: [
    ["work", "Work", "blue", "circle"], ["personal", "Personal", "coral", "square"],
    ["health", "Health", "green", "square"], ["interests", "Interests", "blue", "square", true],
    ["travel", "Travel", "green", "triangle", true], ["holidays", "Holidays", "coral", "circle", true]
  ].map(([id, name, color, shape, extra]) => ({ id, name, color, shape, extra, mode: "on" })),
  events: []
};

let data = loadData();
let year = new Date().getFullYear();
let draft = null;        // event being created or edited
let dragStart = null;    // first date of a mouse drag
let editedCategory = null;
let showExtra = false;    // "More..." inside the event editor

function loadData() {
  try { return JSON.parse(localStorage.getItem(STORAGE_KEY)) || defaults; }
  catch { return defaults; }
}
function saveData() {
  try { localStorage.setItem(STORAGE_KEY, JSON.stringify(data)); }
  catch { console.warn("Could not save"); }
}

// Dates are stored as "YYYY-MM-DD" text, so they sort and compare correctly
const toKey = (y, m, d) => `${y}-${String(m + 1).padStart(2, "0")}-${String(d).padStart(2, "0")}`;
const findCategory = (id) => data.categories.find((c) => c.id === id);

function make(tag, className, text = "") {
  const element = document.createElement(tag);
  element.className = className;
  element.textContent = text;
  return element;
}
function makeIcon(category) {
  return make("span", category ? `icon ${category.color} ${category.shape}` : "icon none circle");
}
function makeChip(category, onClick) {
  const chip = make("button", "chip");
  chip.type = "button";
  chip.append(makeIcon(category), category ? category.name : "None");
  if (category) chip.dataset.mode = category.mode;
  chip.addEventListener("click", onClick);
  return chip;
}

/* ---------- Calendar ---------- */
function renderCalendar() {
  $("year-label").textContent = year;
  const now = new Date();
  const todayKey = toKey(now.getFullYear(), now.getMonth(), now.getDate());

  const rows = MONTHS.map((name, month) => {
    const row = make("div", "month-row");
    row.append(make("div", "month-name", name));
    const length = new Date(year, month + 1, 0).getDate(); // handles leap years

    for (let day = 1; day <= 31; day++) {
      const cell = make("div", "day", day <= length ? day : "");
      if (day > length) {
        cell.classList.add("invalid");
      } else {
        cell.dataset.date = toKey(year, month, day);
        const weekday = new Date(year, month, day).getDay();
        if (weekday === 0 || weekday === 6) cell.classList.add("weekend");
        if (cell.dataset.date === todayKey) cell.classList.add("today");
      }
      row.append(cell);
    }
    renderRowEvents(row, toKey(year, month, 1), toKey(year, month, length));
    return row;
  });
  $("calendar").replaceChildren(...rows);
  if (draft) highlight(draft.start, draft.end);
}

function renderRowEvents(row, first, last) {
  // While editing, the draft replaces the saved copy, giving a live preview
  const list = data.events.filter((e) => !draft || e.id !== draft.id);
  if (draft) list.push(draft);

  const laneEnds = []; // last day used in each horizontal lane
  list.filter((e) => e.start <= last && e.end >= first)
    .sort((a, b) => a.start.localeCompare(b.start))
    .forEach((event) => {
      const category = findCategory(event.category);
      if (category && category.mode === "off") return;

      // Cut the event to the part that falls inside this month
      const from = Number((event.start > first ? event.start : first).slice(8));
      const to = Number((event.end < last ? event.end : last).slice(8));
      let lane = laneEnds.findIndex((end) => end < from);
      if (lane === -1) lane = laneEnds.length;
      laneEnds[lane] = to;

      const bar = make("button", "event");
      if (category && category.mode === "mute") bar.classList.add("mute");
      bar.style.setProperty("--c", category ? `var(--${category.color}-line)` : "#444");
      bar.style.setProperty("--start", from - 1);
      bar.style.setProperty("--span", to - from + 1);
      bar.style.setProperty("--lane", lane);
      bar.append(makeIcon(category), make("span", "event-name", event.name || "Untitled"));
      if (event.start !== event.end) bar.append(make("span", "event-line"), makeIcon(category));
      bar.addEventListener("click", () => openEditor({ ...event }));
      if (draft && event.id === draft.id && event.start === event.end) bar.classList.add("preview");
      row.append(bar);
    });
  row.style.setProperty("--extra", Math.max(0, laneEnds.length - 1));
}

/* ---------- Selecting dates ---------- */
function highlight(start, end) {
  document.querySelectorAll(".day[data-date]").forEach((cell) => {
    cell.classList.toggle("selected", cell.dataset.date >= start && cell.dataset.date <= end);
  });
}

$("calendar").addEventListener("pointerdown", (e) => {
  const date = e.target.dataset.date;
  if (!date || e.button !== 0) return;
  dragStart = { from: date, to: date };
  highlight(date, date);
});
$("calendar").addEventListener("pointerover", (e) => {
  const date = e.target.dataset.date;
  if (!dragStart || !date) return; // invalid dates have no data-date
  dragStart.to = date;
  highlight(...[dragStart.from, date].sort());
});
window.addEventListener("pointerup", () => {
  if (!dragStart) return;
  const [start, end] = [dragStart.from, dragStart.to].sort();
  dragStart = null;
  openEditor({ id: String(Date.now()), name: "", category: null, start, end });
});
window.addEventListener("pointercancel", () => { dragStart = null; });

/* ---------- Event editor ---------- */
function formatDate(key) {
  return new Date(key + "T00:00").toLocaleDateString("en-US",
    { weekday: "long", month: "short", day: "numeric", year: "numeric" });
}

// Place a panel near an element, keeping it on screen
function placePopup(popup, anchor, offset) {
  popup.hidden = false;
  const box = anchor.getBoundingClientRect();
  const left = Math.max(8, Math.min(box.left, innerWidth - popup.offsetWidth - 8));
  let top = box.top + offset;
  if (top + popup.offsetHeight > innerHeight - 8) top = box.top - popup.offsetHeight - 4;
  top = Math.max(8, top);
  popup.style.left = `${left + scrollX}px`;
  popup.style.top = `${top + scrollY}px`;
}

function openEditor(event) {
  closePopups();
  draft = event;
  showExtra = false;
  const saved = data.events.some((e) => e.id === draft.id);
  $("event-name").value = draft.name;
  $("date-label").textContent = draft.start === draft.end
    ? formatDate(draft.start) : `${formatDate(draft.start)} – ${formatDate(draft.end)}`;
  $("submit-button").textContent = saved ? "Save ↵" : "Add ↵";
  $("delete-event").hidden = !saved;
  renderEditorCategories();
  renderCalendar();
  const anchor = document.querySelector(`[data-date="${draft.start}"]`);
  if (anchor) placePopup($("event-editor"), anchor, 52);
  $("event-name").focus({ preventScroll: true });
}

function renderEditorCategories() {
  // Like the reference: main categories, then More, then None
  const shown = data.categories.filter((c) => !c.extra || showExtra || c.id === draft.category);
  const chips = [...shown, null].map((category) => {
    const id = category ? category.id : null;
    const chip = makeChip(category, () => {
      draft.category = id;
      renderEditorCategories();
      renderCalendar();
    });
    chip.classList.toggle("selected", draft.category === id);
    return chip;
  });
  const more = make("button", "chip dotted", "More...");
  more.type = "button";
  more.addEventListener("click", () => { showExtra = !showExtra; renderEditorCategories(); });
  chips.splice(-1, 0, more);
  $("editor-categories").replaceChildren(...chips);
}

$("event-name").addEventListener("input", (e) => { draft.name = e.target.value; renderCalendar(); });
$("event-editor").addEventListener("submit", (e) => {
  e.preventDefault();
  draft.name = draft.name.trim() || "Untitled";
  data.events = data.events.filter((item) => item.id !== draft.id).concat(draft);
  saveData();
  closePopups();
});
$("delete-event").addEventListener("click", () => {
  data.events = data.events.filter((item) => item.id !== draft.id);
  saveData();
  closePopups();
});

/* ---------- Categories ---------- */
function renderCategoryBar() {
  const chips = data.categories.filter((c) => !c.extra)
    .map((category) => makeChip(category, (e) => openCategory(category, e.currentTarget)));
  $("category-list").replaceChildren(...chips);
}

function openCategory(category, anchor) {
  const box = anchor.getBoundingClientRect(); // measure before the menu closes
  closePopups();
  editedCategory = category;
  $("category-name").value = category.name;
  renderCategoryPanel();
  placePopup($("category-panel"), { getBoundingClientRect: () => box }, 38);
  $("category-name").select();
}

function renderCategoryPanel() {
  const swatches = [];
  ["circle", "square", "triangle"].forEach((shape) => {
    ["blue", "coral", "green"].forEach((color) => {
      const button = make("button", "swatch");
      button.setAttribute("aria-label", `${color} ${shape}`);
      button.append(makeIcon({ color, shape }));
      button.classList.toggle("selected", editedCategory.color === color && editedCategory.shape === shape);
      button.addEventListener("click", () => updateCategory({ color, shape }));
      swatches.push(button);
    });
  });
  $("swatches").replaceChildren(...swatches);
  document.querySelectorAll("[data-mode]").forEach((button) => {
    if (button.parentElement.id === "mode-switch")
      button.classList.toggle("selected", button.dataset.mode === editedCategory.mode);
  });
  const count = data.events.filter((e) => e.category === editedCategory.id).length;
  $("event-count").textContent = `${count} events in this category`;
}

function updateCategory(changes) {
  Object.assign(editedCategory, changes);
  saveData();
  renderCategoryBar();
  renderCategoryPanel();
  renderCalendar();
}

$("category-name").addEventListener("input", (e) => updateCategory({ name: e.target.value }));
$("mode-switch").addEventListener("click", (e) => {
  if (e.target.dataset.mode) updateCategory({ mode: e.target.dataset.mode });
});
$("add-category").addEventListener("click", () => {
  const category = { id: String(Date.now()), name: "New category", color: "green", shape: "circle", mode: "on" };
  data.categories.push(category);
  saveData();
  renderCategoryBar();
  openCategory(category, $("category-list").lastElementChild);
});
$("delete-category").addEventListener("click", () => {
  data.categories = data.categories.filter((c) => c !== editedCategory);
  data.events.forEach((e) => { if (e.category === editedCategory.id) e.category = null; });
  saveData();
  closePopups();
  renderCategoryBar();
});
$("more-button").addEventListener("click", () => {
  closePopups();
  const chips = data.categories.filter((c) => c.extra)
    .map((category) => makeChip(category, (e) => openCategory(category, e.currentTarget)));
  $("more-menu").replaceChildren(...chips);
  placePopup($("more-menu"), $("more-button"), 36);
});

/* ---------- Closing and navigation ---------- */
function closePopups() {
  document.querySelectorAll(".popup").forEach((popup) => { popup.hidden = true; });
  if (draft) { draft = null; renderCalendar(); }
  highlight("1", "0"); // empty range clears the selection
}
document.querySelectorAll(".close-button").forEach((b) => b.addEventListener("click", closePopups));
document.addEventListener("keydown", (e) => { if (e.key === "Escape") closePopups(); });
// composedPath still works if the clicked button has just been redrawn
document.addEventListener("pointerdown", (e) => {
  if (!e.composedPath().some((el) => el.classList && el.classList.contains("popup"))) closePopups();
}, true);

$("prev-year").addEventListener("click", () => { year--; renderCalendar(); });
$("next-year").addEventListener("click", () => { year++; renderCalendar(); });

renderCategoryBar();
renderCalendar();
