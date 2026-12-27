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
- sauna.js: the glowing coal gauge on the Sauna page. Its pictures in sauna/ are painted by tools/ember_gauge.py (needs gcc)
- form3d.js: the 3D Form & Placement guide (hands and full body). Source in tools/form3d/ (bundle main.src.js with esbuild, `--loader:.glb=binary --loader:.bin=binary`).
  Uses three.js and the WebXR Input Profiles generic hand, both MIT licensed.
- tools/form3d/body3d.bin: the 3D body, its joints and muscle areas. Made by tools/form3d/build_body.py from the MakeHuman base mesh (CC0).
- exercises/: (when replacing clips, raise `CV` in exercises.js) NAME.mp4 (full size), NAME_s.mp4 (thumbnail), NAME.webp (still), NAME_t.webp (264x198 list picture, quality 74; every list row needs one). Lists show the small picture and only play clips for rows on screen (`RS_X.thumb`); long lists use `key-by` so unchanged rows are kept
- tools/newscreens.py writes the training, path, celebration and admin screens; then run tools/build.py
- assets/: logo, coins and Boreal Crown images
- tools/form3d/db3d.src.js: the dumbbell lifts and the pull-up (one entry per lift: props, pose, steps, camera).
- tools/form3d/more-*.src.js: the 84 core, bodyweight, barbell, dumbbell, cable, machine, kettlebell, cardio and recovery lifts (same entry format; more-lib.src.js has the shared equipment and pose helpers).
- tools/studio/: the gym athlete who performs those lifts in the demo clips, and render.py, which films them. athlete.bin is made from the MakeHuman base mesh (CC0).
- form3d.js is built from tools/form3d/ and matches it. Rebuild with esbuild (see form3d.js above) after any change there.
- NOTE: tools/newscreens.py is older than some files in tools/src/ (Admin, Exercise, Library, Victory, Workout). Edit those in tools/src/ directly; running newscreens.py would overwrite newer work.

## Seedling pop-ups
`seedling.js` pops a random seedling up on the Sauna page (shivers, robe and hat on, points to the Sauna tokens bundles) and on the Guardians pages (sprouts and waves). Each visit shows a different one of the eight. Clips are in `seedlings/`: colour in the top half, see-through mask in the bottom half, plus the last frame as `.webp` for phones that can't play them or have reduced motion on. The lines he says are at the top of `seedling.js`.
`NAME_protein.mp4` (480x720, same colour-over-mask layout) plays with "Way to Go!!!" the first time each day that somebody's food reaches their protein goal.
- videos/: clips on the Videos tab (`tools/src/Videos.dc.html`; add a line to `RS_VIDS` for a new one).
- realm/: art for the Boreal Realm look (forest backdrop, path icons, wreaths). The look itself is `tools/src/realm.css` (frames `.rsf`, tabs `.rtabs`, gear tiles `.rgear`, shop cards `.rcard`, bars `.rbar`), shared by Guardian, Marketplace and Community. The attributes wheel and list is one component, `tools/src/RealmPaths.dc.html`.

### Guardian cut-outs
`guardians/gc_KEY.webp` holds the soft outline of each action pose. `RS_R.Figure` uses it to fade out the painted forest and to make the aura. After changing a `gp_` picture, run `python3 tools/guardian_cut.py KEY`.

### Logging fields
Cardio exercises have one line per round (`x.ln` in `exercises.js`): time, distance, metres, incline, level, floors, jumps or calories, whichever fits the machine. Stretches and holds (`t:'sec'`) have sets, seconds and an optional weight. Distances are stored in km; `RS_S.dist()` holds the member's km/mi choice.
The 3D guides for the multi hip machine, treadmill, rowing machine and cable flies are in `tools/form3d/more-new.src.js` and `more-machine.src.js`.

### Nutrition
- `nutrition.js`: diary, goals, food search, online lookups and the camera scanner (`RS_F`). Diaries are kept on the phone under `rootStrength.food.MEMBER`.
- `foods/cnf.json`: 5,993 foods from the Canadian Nutrient File 2026, Health Canada (Open Government Licence - Canada). Rebuild with `tools/foods/mk.py`; everyday names are in `tools/foods/pop.txt`.
- `foods/usda/`: about 427,000 American products from USDA FoodData Central, October 2026 (public domain), split into small files. To update: download the Branded Foods JSON zip, then `tools/foods/usda_pull.py ZIP b.jsonl` and `tools/foods/usda_build.py b.jsonl foods/usda`, and raise `UV` in `nutrition.js`. Do not put a USDA API key in this public code; they shut off keys they find.
- Restaurant names: `SIM` in `nutrition.js` points names people type ("big mac") to standard fast foods in the Canadian list, shown under "Similar foods" and labelled as not the restaurant's own numbers. Never copy a restaurant's or another app's food list into this project.
- Brand search asks Open Food Facts for Canada first, then every country when Canada has fewer than 12 matches.
- Shared label scans: `tools/foodshare/worker.js` runs on Cloudflare (its own Worker, with a D1 database bound as `DB`). The app uses it once its address is put in `SHARE` at the top of `nutrition.js`; empty means off. Only foods a member read off a package are sent. Nothing from Open Food Facts goes in.
- `scan/`: zxing-wasm 3.1.9 (MIT), which reads the barcodes on the phone.
- `label.js` (`RS_L`): reads the Nutrition Facts table from a photo, on the phone. `label/` holds tesseract.js 7.0.0 with its English data (Apache 2.0). It is fetched the first time somebody takes a label photo; raise `V` in `label.js` if those files change. Numbers it can't back up are marked for the person to check.
- Open Food Facts data is under the Open Database License: ask it live, keep the credit line, and never merge it into another food database.
- The Nutrition gauge and the three small bars (snow, ice, ember) are drawn in `sauna.js` with the strips in `gauges/` (made by `tools/gauge_strips.py`) (`RS_SAUNA.gauge(..., "green")` and `RS_SAUNA.bar`).
- Screens: `Nutrition`, `Foods`, `Food`, `FoodNew`, `FoodGoals`, `FoodLog` (calendar) in `tools/src/`.

### Avatar wardrobe, views and packs
- `avatar.js` stacks the pieces. Everything shares one 700 x 1500 space, feet at the bottom. Views: `b` front, `h` portrait (the same space, 3x), `k` back, `l` left. Right is the left view flipped, so it has no files.
- A piece is two files in `av/`: `{m|f}{view}_{name}.webp` (colour) and `_m.webp` (four masks on top of each other: cover, skin, tint, alpha). `packs/avatar.js` says where each one goes and what it is.
- Layer order, back to front: body, face, lashes, eyebrows, cropped top, shoes, bottoms, top, ring, gloves, watch, bracelet, necklace, then the body shape is applied, then beard, hair, glasses, headband, earrings, hat. In the side view a cropped top goes over the bottoms so the arm stays in front.
- Fit: a piece is placed once on the standard body. `av/*.bin` then bends everything worn to the build, so no piece needs four versions. The four builds blend (`look.mix`), which is how the in-between shapes work. `RS_AV.dials(size, muscle)` makes a blend.
- `tools/avatar/fit.py` holds the front rules and body points, `turn.py` the back and side rules, `smooth_shapes.py` is for new body shapes (run once).

### New packs
Avatar pictures: copy an entry in `tools/packs/avatar_2026_12.json` as a pattern, then
`python3 tools/import_avatar.py ASSET_FOLDER tools/packs/avatar_NAME.json` and `python3 tools/build.py`. The new pieces show up in the avatar maker by themselves. A new kind of thing (say, scarves) needs one new rule in `fit.py`.
Exercise GIFs: copy an entry in `tools/packs/exercises_2026_12.json`, then
`python3 tools/import_exercises.py GIF_FOLDER tools/packs/exercises_NAME.json --check`, again without `--check`, and `python3 tools/build.py`. It refuses duplicates. Every exercise has equipment (`eq`) and type (`ty`).
Never change an `id` once it is live: saved avatars and workout logs use it.

### Progress avatar
- `body.js` (`RS_BODY`) and `tools/src/Progress.dc.html`. Off until a member turns it on; check-ins are kept on the phone under `rootStrength.body.MEMBER`. The rules for what changes the shape are at the top of `body.js`. It never touches the Guardian, points or tiers.
- A gym scale can hand over a reading with `window.dispatchEvent(new CustomEvent('rs-scale', { detail: { kg: 80.2, fat: 24.1, mus: 34.5 } }))`. It only counts when the signed-in member has turned the feature on.

### Member accounts and bookings
- `tools/members/worker.js` is the server (Cloudflare Worker `root-strength-members`, D1 database bound as `DB`, secret `OWNER_CODE` for making the owner account). It decides who is a member, who has a spot and who may use a door. `account.js` (`RS_A`) talks to it, and `booking.js` shows its answers.
- Off for everybody until launch. Open the app once with `?server=1` to try it on one phone, `?server=0` to go back.
- Manitoba has stayed on UTC-5 all year since Nov 2026. The server and app use that number, not the phone's time zone.
- `came` on a booking must be set when a door opens for it. The sauna stays shut to the next person until whoever came is out.
- Doors: `tools/door/gym.src.ps1` runs on the gym PC (`tools/door/pack.py` makes the one-line `gym.txt` to paste). It asks the server every 2 seconds what each fob may do and makes UniFi match, using one timed UniFi visitor per member with their fob on it. The door rules are `access()` and `pass()` in `worker.js`; the PC decides nothing.
- UniFi door names must contain Front (or Entry, Main) and Sauna (or Treatment). Key permissions: Visitor edit, Locations edit, Credentials edit, Devices view, System Log view.
- After a gap of more than 90 seconds (power, internet or PC), whoever had the sauna counts as inside until they tap I'm out or the owner clears it.
- Wiring: front strike fail-secure on COM+NO, treatment room strike fail-safe on COM+NC. The software is the same for both.

### Gym team, payments and the books
- Two roles besides members: Owner (everything) and Admin (only what an Owner ticks on the Team page). `PERMS` and the `need` table in `worker.js` decide; the screens only hide what the server would refuse.
- Screens: `Members` (people and approvals), `Person`, `Doors`, `Bookings`, `Money`, `Team`. With the server on, the old PIN Admin page sends staff to `Members`.
- `books.js` (`RS_BOOKS`) does the yearly math and the two spreadsheets. Entries are never erased, only crossed out. Deposits are not income. GST and PST are taken out of amounts only from the registration dates on.
- Points, embers and Guardian changes are sent as gifts and land on the member's phone the next time it opens the app. The phone reports points, level and Guardian back for the team to see.
