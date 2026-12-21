# Root Strength app

An installable web app version of the Root Strength design (sample data).

## Put it online
Upload everything in this folder (keep the folder layout) to any static host,
for example GitHub Pages or Netlify. `index.html` is the start page.

## Install on a phone
- iPhone: open the link in Safari, tap Share, then "Add to Home Screen".
- Android: open the link in Chrome, tap the menu, then "Install app".

## Updating
Replace the files on the host. The app checks for the newest version each time
it opens, so close and reopen it to see changes.

## Files
- index.html: start page
- screens.js: the screens (generated from the design canvas)
- engine.js: runs the screens
- sw.js, manifest.webmanifest, icons/: what makes it installable
- exercises.js: the exercise library, how-to text, grip setups and ready-made programs
- store.js: members, points, tokens, workouts and admin tools (saved on this device only; see the note at the top)
- victory.js: the finish-a-workout celebration
- form3d.js: the 3D Form & Hand Placement animation. Source in tools/form3d/ (bundle with esbuild, `--loader:.glb=binary`).
  Uses three.js and the WebXR Input Profiles generic hand, both MIT licensed.
- exercises/: NAME.mp4 (full size), NAME_s.mp4 (thumbnail), NAME.webp (still)
- tools/newscreens.py writes the training, path, celebration and admin screens; then run tools/build.py
- assets/: logo, coins and Boreal Crown images
