# CHESSKRAFT MASTER FILE
This is the only file to use. Ignore all earlier packs.

---

# PART A: Instructions for you (Aditya)

**Step 1.** On your computer, make a folder and put two files in it: this file, and your HTML
renamed to `main_green.html`.

**Step 2.** Keep the GitHub repository **private** (it is a client's project).

**Step 3.** Open that folder in Antigravity. Paste the prompt in PART D, task AG-1.
Replace `<REPO_URL>` with your repository link first.

**Step 4.** When AG-1 is DONE, paste its report to the Leader (Claude chat).

**Step 5.** Only after the Leader says OK, start AG-2, then the other agents.

**Do I attach the HTML?**
| Agent | What to do |
|---|---|
| Antigravity | No attachment. The file is in the folder. |
| Claude / ChatGPT | After AG-1, the HTML is in GitHub. Tell them to read `reference/main_green.html`. If they cannot open it, attach it. |

**If Claude or ChatGPT cannot push to GitHub** (chat connections are often read-only):
they give you complete files with their paths. Upload them on github.com with
"Add file > Upload files" into the same folder. This saves Antigravity tokens.

**How the Leader monitors:** it checks only when you message it. Send the reports, or add the
repo files to the chat from GitHub.

---

# PART B: Project information (A to Z)

**What:** Android app (APK) for Chesskraft Academy, a client's chess academy.
**Source:** `main_green.html`, a working prototype. Data is in memory; login, payment and
tournament results are demo only.
**Users:** about 40 students, their parents, coaches, admin.

**Screens to keep**
- Public: landing, sign up, login, promotions
- Parent: home, attendance, leave note, notifications, videos, coaches, tournaments, registration
- Coach: home (batches), mark attendance, leave notes, videos, tournaments
- Admin: dashboard, people, fees, library, videos, promotions, tournament management

**Approved changes (nothing else)**
1. Remove the Parent/Coach/Admin switcher. The role comes from the account.
2. Demo OTP login becomes Google sign-in.
3. Demo checkout and card fields become UPI QR + "Pay with UPI app". Parent enters the
   transaction reference; admin checks the bank and marks it paid.

**Technology**
- Existing HTML/CSS/JavaScript, wrapped with Capacitor into an APK
- Supabase: database, Google login, Row Level Security, live updates
- Firebase Cloud Messaging: phone notifications
- Videos: unlisted YouTube links
- Package name: `com.chesskraft.academy` (confirm with client; hard to change later)

**Tournament**
- Swiss system, at most 30 players / 15 boards at once
- Admin sets time control, starts and pauses rounds, watches all boards
- Admin can correct pairings and results
- Byes, colour history, no rematches, tie-breaks, standings
- Assumption until confirmed: players use physical clocks; the app records the time control
- Not FIDE certified

**Access rules**
- Parent sees only their own children; admin approves the parent-child link
- Coach sees only their own batches
- Only admin sees fees and all people
- Enforced in the database, not just hidden on screen
- Parent consent is recorded for children's data

**Costs:** client pays. Free tiers first; optional Supabase Pro ($25/month); Android
developer account ($25 once).

**Phases:** 0 structure > 1 base APK > 2 database and login > 3 attendance and notes >
4 tournaments > 5 fees, videos, promotions > 6 testing and release

---

# PART C: Common rules (every agent)

```
You are on the Chesskraft team. Read docs/MASTER.md in the repo before working.
1. Do only your task. Then stop.
2. Keep the UI the same, except the approved changes in MASTER.md.
3. Edit only your own folders:
   FILER (Antigravity): project setup, docs/, app/android/, app config files, app/www/ (except tournament rules in app/www/js/tournament/engine.js)
   BACKEND (Claude): supabase/
   TOURNAMENT (ChatGPT 2): app/www/js/tournament/engine.js, tests/, docs/TOURNAMENT.md
   Everyone: your own file in reports/
4. Never edit reference/. Never commit passwords, secret keys or real personal data.
5. Never claim something works unless you tested it.
6. Write your report to reports/<TASK-ID>.md:
   Task | Agent | DONE/PARTLY/BLOCKED | Files changed | How tested | Problems | Questions
7. Push:
   git pull --rebase origin main
   git add <your files only>
   git commit -m "<TASK-ID>: short description"
   git push origin main
   Never force push. If there is a conflict, stop and report it.
   If you cannot push, give complete files with their paths instead. Never say you pushed
   unless the push succeeded.
```

---

# PART D: Tasks

## AG-1 (Antigravity): build the structure. START HERE

```
You are FILER on the Chesskraft team. Your token budget is small: do not explain, do not
read the HTML contents, do not redesign anything.
The current folder has CHESSKRAFT_MASTER.md and main_green.html. Repo: <REPO_URL>

1. Clone the repo into a new subfolder "chesskraft". If it already has files, keep them,
   and report any name clash instead of overwriting.
2. Create:
   reference/  app/www/css/  app/www/js/tournament/  supabase/  tests/  docs/  reports/
   Put a .gitkeep in empty folders.
3. Copy main_green.html to reference/main_green.html and app/www/index.html (unchanged).
4. Copy CHESSKRAFT_MASTER.md to docs/MASTER.md.
5. Create docs/STATUS.md ("Phase 0: structure created"), docs/DETAILS.md with headings:
   Logo, Admin and coach emails, Batches and fees, UPI ID and QR, Tournament settings,
   Consent text. Create a short README.md.
6. Create .gitignore covering: node_modules/, .env*, *.keystore, *.jks,
   google-services.json, app/android/build/, app/android/app/build/, *.apk
7. Check (do not install) versions of git, node, npm, java, and whether Android Studio/SDK exists.
8. Write reports/AG-1.md, including the versions.
9. Commit "AG-1: project structure" and push to main. No force push.
Reply in under 10 lines: DONE/BLOCKED, commit id, versions, errors.
```

## AG-2 (Antigravity): first APK. After Leader's OK

```
FILER. Task AG-2. Follow docs/MASTER.md. Do not edit anything in app/www.
If Node, Java JDK or Android SDK is missing or too old for the current Capacitor, list what
is needed and ask me before installing.
In app/:
  npm init -y
  npm install @capacitor/core @capacitor/android
  npm install -D @capacitor/cli
  npx cap init "Chesskraft" com.chesskraft.academy --web-dir www
  npx cap add android
  npx cap sync android
  cd android, then build: gradlew.bat assembleDebug (Windows) or ./gradlew assembleDebug
Expected APK: app/android/app/build/outputs/apk/debug/app-debug.apk
Write reports/AG-2.md, commit, push. Reply in under 10 lines with the APK path or the error.
```
Then install that APK on your phone and tell the Leader what looks wrong.

## BE-1 (Claude). After AG-1. Paste PART C first
```
You are BACKEND. Task BE-1. Read docs/MASTER.md and reference/main_green.html.
Create supabase/schema.md: tables, columns, relations, and who can read/write each table.
No SQL yet. List your questions.
```

## FE-1 (ChatGPT 1). After AG-2. Paste PART C first
```
You are FRONTEND. Task FE-1. Read docs/MASTER.md and app/www/index.html.
Plan how to split it into css and js files with no visual or behaviour change. Write the plan
and a screen-by-screen test checklist in reports/FE-1.md. Do not split yet.
```

## TO-1 (ChatGPT 2). After AG-1. Paste PART C first
```
You are TOURNAMENT. Task TO-1. Read docs/MASTER.md and reference/main_green.html.
Write docs/TOURNAMENT.md: pairing, colours, byes, late entry, withdrawal, tie-breaks, result
entry, admin override, time control. List faults in pairRound(). Ask the arbiter your rule
questions. No code yet.
```
