# AG-3 Report

| Field | Value |
|---|---|
| Task | AG-3 |
| Agent | FILER + FRONTEND (Antigravity) |
| Status | DONE |
| Files changed | `reports/screens/before/` (27 PNGs), `reports/screens/after/` (27 PNGs), `app/www/index.html`, `app/www/css/base.css`, `app/www/css/app.css`, `app/www/css/fonts.css`, `app/www/fonts/*.woff2`, `app/www/js/*.js`, `app/www/js/tournament/*.js`, `app/android/app/src/main/java/com/chesskraft/academy/MainActivity.java`, `tests/tournament.test.js`, `docs/STATUS.md`, `docs/MASTER.md`, `reports/AG-3.md` |
| How tested | Headless Chrome CDP at 390x844 @2x: 27 before + 27 after screenshots, 369 buttons clicked, 0 console/runtime errors, 0 failed network requests. `cmp -s`: 23/27 byte-identical (4 differed on animation frames; visually verified identical). `node tests/tournament.test.js`: ran 5, 16, 30 player 5-round Swiss checks. `./gradlew assembleDebug --no-daemon`: built 4.2M APK. `adb devices -l`: no device connected. |
| Problems | Splitting scripts exposed hoisted init order bug (`let S=init();` ran before `seedVids`/`seedPromos` loaded) — fixed in step 3 by moving `S=init()` to end of `js/app.js`. No phone connected via USB for `adb install`. |
| Questions | Confirm tournament rules (colour balancing, backtracking against rematches) before TOURNAMENT agent fixes `pairRound`. |

## Step Commits

1. `a69e91f` — before screenshots (27 screens)
2. `b23880d` — split `app/www/index.html` into 2 CSS + 15 plain JS files (`js/tournament/` for pairing/standings/views)
3. `863325c` — fix `init()` order, capture 27 after screenshots, clicked 369 buttons, 0 errors
4. `4f3c1a5` — bundle `Bricolage Grotesque` & `DM Sans` latin `.woff2` locally (77 KB total)
5. `ca73f95` — Android back button (`OnBackPressedCallback` -> `window.__ckBack`) and `WindowInsetsCompat` system-bar/cutout padding
6. `1fc2a1c` — `tests/tournament.test.js` (5, 16, 30 players × 5 rounds)
7. Debug APK rebuilt (`app/android/app/build/outputs/apk/debug/app-debug.apk`, 4.2M); `adb`: no device connected
8. This commit — `docs/STATUS.md`, `docs/MASTER.md`, `reports/AG-3.md`

## Tournament Test Failures (Not Fixed)

Total: **34 failures** across 5, 16, and 30 players (5 rounds, deterministic seed).
0 duplicate byes, 0 `pts()`/`pts(t, upto)` mismatches, 0 `stand()` ordering/rank errors.

- **5 players (8 failures):** 2 rematches (`R2: test5p02|test5p04`, `R4: test5p03|test5p05`), 2 colour imbalances (`4W/0B`, `0W/4B`), 4 players with 3+ same colour in a row.
- **16 players (9 failures):** 0 rematches, 3 colour imbalances (`4W/1B`, `1W/4B`, `4W/1B`), 6 players with 3+ same colour in a row.
- **30 players (17 failures):** 1 rematch (`R5: test30p21|test30p30`), 5 colour imbalances (up to `5W/0B`), 11 players with 3+ same colour in a row.

Root causes in `pairRound()` (`app/www/js/tournament/engine.js`): greedy pairing without backtracking allows rematches, and colours alternate by board index instead of player colour history.
