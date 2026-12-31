# ProgCal
A linear year calendar with date selection, range selection, events and categories.
Built with HTML, CSS and vanilla JavaScript.

## Run
Extract the ZIP and open `ProgCal/index.html`.

## Use
Click a date, or drag across several, to add an event. Click an event to edit or delete it.
Click a category to rename, restyle, mute, hide or delete it. Esc or an outside click closes a panel.
Data is saved in your browser's localStorage.

## How it works
12 CSS Grid rows hold a month name and 31 columns. Each event is split by month and
placed over its row using its start column and length; overlaps go into separate lanes.
