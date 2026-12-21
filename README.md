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
- form3d.js: the 3D Form & Placement guide (hands and full body). Source in tools/form3d/ (bundle main.src.js with esbuild, `--loader:.glb=binary --loader:.bin=binary`).
  Uses three.js and the WebXR Input Profiles generic hand, both MIT licensed.
- tools/form3d/body3d.bin: the 3D body, its joints and muscle areas. Made by tools/form3d/build_body.py from the MakeHuman base mesh (CC0).
- exercises/: NAME.mp4 (full size), NAME_s.mp4 (thumbnail), NAME.webp (still)
- tools/newscreens.py writes the training, path, celebration and admin screens; then run tools/build.py
- assets/: logo, coins and Boreal Crown images
- NOTE: form3d.js has fixes made after tools/form3d/body3d.src.js (bar stays in front of the legs, chest-supported row). Port them to the source before rebuilding form3d.js, or they will be lost.
