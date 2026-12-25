Phase 1 complete (AG-3):
- `reference/main_green.html` screenshotted (27 screens) before editing (`reports/screens/before/`)
- `app/www/index.html` split into plain CSS/JS files (`css/`, `js/`, `js/tournament/`) with zero console errors
- After screenshots captured (`reports/screens/after/`), 369 buttons clicked, 23/27 byte-identical (4 differed only in live animation frames)
- Google Fonts (`Bricolage Grotesque`, `DM Sans`) bundled locally in `app/www/fonts/`
- Android back button (`window.__ckBack`) and system-bar/cutout insets added in `MainActivity.java`
- Tournament tests added in `tests/tournament.test.js` (34 failures reported, none fixed)
- Debug APK rebuilt (`app/android/app/build/outputs/apk/debug/app-debug.apk`, 4.2M); no USB device connected for `adb install`
