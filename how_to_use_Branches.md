# How to Use Git Branches

## Prog-Net Team Notes

Branches let each team member work independently without directly changing the shared `main` branch.

## 1. Why use branches?

Imagine `main` is our stable project. Instead of everyone pushing directly to it, each person creates a separate branch for their task.

``` text
main ────────────────●──────────●
          \          /          /
           ●──●─────           feature/login
```

This allows us to: - Work on different features simultaneously. - Experiment without affecting stable code. - Review each other's work before merging. - Reduce conflicts and avoid overwriting teammates' changes.

Different files reduce the chance of conflicts, but do not guarantee conflict-free merging.

## 2. Our branching strategy

We will use a simple feature-branch workflow.

  Branch             Purpose
  ------------------ ------------------------
  `main`             Stable, shared project
  `feature/...`      New features
  `fix/...`          Bug fixes
  `docs/...`         Documentation
  `experiment/...`   Testing ideas

Examples: `feature/login-page`, `feature/cart`, `fix/navbar`, `docs/readme`.

**Team rules:** - Never push unfinished work directly to `main`. - Create a separate branch for each task. - Pull the latest `main` before starting. - Test your changes before submitting a Pull Request (PR). - Ask a teammate to review the PR before merging. - Never force-push to `main`.

## 3. Start a new branch

Open Git Bash or the VS Code terminal inside your project folder.

### Step 1: Check your current branch

``` bash
git branch
git status
```

The asterisk shows your current branch.

### Step 2: Update main

Make sure your working directory is clean before switching.

``` bash
git switch main
git pull origin main
```

### Step 3: Create and switch to a branch

``` bash
git switch -c feature/login-page
```

This creates the branch from your current branch and switches to it.

Older equivalent:

``` bash
git checkout -b feature/login-page
```

## 4. Work and commit

Edit your files, then review your changes:

``` bash
git status
git diff
```

Stage and commit:

``` bash
git add .
git diff --staged
git commit -m "Add login page layout"
```

Prefer staging specific files when possible:

``` bash
git add pages/login.html css/login.css
git commit -m "Add login page layout"
```

Make small, meaningful commits. Check that `git add .` has not included secrets, unwanted files, or generated files.

## 5. Push your branch to GitHub

The first time:

``` bash
git push -u origin feature/login-page
```

After that:

``` bash
git push
```

`-u` connects your local branch to the remote branch, so future pushes can use the shorter command.

## 6. Create a Pull Request (PR)

1.  Open the repository on GitHub.
2.  Click **Compare & pull request** (or go to Pull requests → New pull request).
3.  Set the base branch to `main`.
4.  Set the compare branch to your feature branch.
5.  Explain what you changed and how you tested it.
6.  Request a teammate's review.
7.  Fix any issues raised in the review and push again.
8.  Merge after approval and successful checks.

A PR is a request to merge your branch into another branch. It does not automatically merge when you push.

## 7. After your PR is merged

Return to `main` and download the merged changes:

``` bash
git switch main
git pull origin main
```

Delete your finished local branch:

``` bash
git branch -d feature/login-page
```

You can also select **Delete branch** on GitHub after merging.

## 8. If main changes while you are working

Update your feature branch regularly, especially before opening a PR:

``` bash
git switch main
git pull origin main
git switch feature/login-page
git merge main
```

This brings the latest `main` changes into your branch. Test again, then push.

## 9. Merge conflicts

A conflict can happen when Git cannot automatically combine changes, such as when two people edit the same lines.

Git will show something like:

``` text
<<<<<<< HEAD
Your branch's version
=======
Incoming branch's version
>>>>>>> main
```

Steps: 1. Run `git status` to identify conflicted files. 2. Open those files in VS Code. 3. Choose the correct changes or combine both versions. 4. Remove all conflict markers. 5. Test the result. 6. Stage the resolved files and finish the merge.

``` bash
git add .
git commit
git push
```

To cancel an unfinished merge:

``` bash
git merge --abort
```

If unsure, ask your teammate before choosing a version.

## 10. How to access a teammate's branch

``` bash
git fetch origin
git branch -a
git switch --track origin/feature/login-page
```

After the tracking branch is created, you can simply use:

``` bash
git switch feature/login-page
```

## 11. Useful commands cheat sheet

  Command                             Purpose
  ----------------------------------- ---------------------------------------------
  `git branch`                        List local branches
  `git branch -a`                     List local and remote-tracking branches
  `git switch main`                   Switch to main
  `git switch -c feature/name`        Create and switch branch
  `git status`                        Check current changes
  `git fetch origin`                  Download remote updates without merging
  `git pull`                          Fetch and integrate updates
  `git push`                          Upload commits
  `git log --oneline --graph --all`   View branch history
  `git diff main...HEAD`              Compare current branch changes against main
  `git branch -d feature/name`        Safely delete a merged local branch

## 12. Example: Two teammates working together

Assume Usman and Mohib are working on ProgCraft.

Usman:

``` bash
git switch main
git pull origin main
git switch -c feature/product-page
```

Mohib:

``` bash
git switch main
git pull origin main
git switch -c feature/navbar
```

Both work independently, commit and push their own branches, then create separate PRs into `main`.

Even though they started from the same project, their commits remain separate until merged. If they edit the same lines, a conflict may still occur.

## 13. Daily workflow to remember

``` text
Update main
    ↓
Create branch
    ↓
Code and test
    ↓
Commit
    ↓
Push
    ↓
Open Pull Request
    ↓
Review and merge
    ↓
Update local main
```

**Golden rule:** Never assume your local repository is up to date. Always check your branch and pull before starting new work.

## References

-   [Git Branching and Merging -- Pro Git](https://git-scm.com/book/en/v2/Git-Branching-Basic-Branching-and-Merging)
-   [GitHub Flow](https://docs.github.com/en/get-started/using-github/github-flow)
-   [NetworkChuck -- You Need to Learn Git Right Now!!](https://www.youtube.com/watch?v=c5TSRxrDEK8&t=233s)
-   [First supplied video](https://www.youtube.com/watch?v=AB3J8ufDYHQ&t=6295s)

These notes combine the accessible reference material with a simplified workflow chosen for the Prog-Net team. The first supplied video's contents could not be independently verified.
