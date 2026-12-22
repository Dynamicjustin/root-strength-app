/* Root Strength exercise library: every exercise, its animation, how-to text and its Form & Hand Placement setup.
   To add an exercise: put NAME.mp4, NAME_s.mp4 and NAME.webp in exercises/, then add a line to X below with clip: 'NAME'. */
(function () {
  'use strict';
  // Grip setups. x = middle of the hand, in metres from the centre of the bar.
  function G(bar, grip, dir, x, widthLabel, more) { return Object.assign({ bar: bar, grip: grip, dir: dir, x: x, widthLabel: widthLabel }, more || {}); }
  var T = {
    press: 'Set the bar low in your palm, over the heel of your hand and in line with your forearm, not up in your fingers.',
    pull: 'Set the bar where your fingers meet your palm. Gripping deeper only makes it roll and pinch.',
    curl: 'Palms up, bar resting across the middle of your palms.',
    wrap: 'Wrap all four fingers, then lock your thumb over them. Squeeze until your knuckles whiten.',
    wPress: 'Stack your knuckles, wrist and elbow in one line. If your hand folds back, the bar pulls on the joint.',
    wPull: 'Keep a straight line from knuckles to elbow. Your arms are hooks: don\'t curl your wrists.',
    wCurl: 'Lock your wrists straight and keep them there the whole rep. Don\'t let them fall back.'
  };
  var S = 'Strength', C = 'Cardio', K = 'Core', R = 'Recovery';
  var X = [
    { id: 'flat-bench', name: 'Flat Barbell Bench Press', alt: 'chest press', g: 'Chest', m: 'Chest, triceps, front delts', clip: 'flat_barbell_bench_press', lvl: 'All levels',
      how: ['Lie with your eyes under the bar.', 'Lower to mid-chest with control.', 'Press up and slightly back over your shoulders.'],
      f: G('bar', 'over', 'press', 0.30, '1.5x SHOULDERS'), w: 'Hands about 1.5 times shoulder width. At the bottom your forearms should point straight up.', a: T.press, st: T.wPress,
      body: 'Pinch your shoulder blades back and down, plant your feet, and tuck your elbows to roughly 45 to 70 degrees.', bad: ['Thumbless grip: the bar can roll out of your hands.', 'Elbows flared straight out to the sides.', 'Benching heavy with no spotter or safety arms.'] },
    { id: 'incline-bench', name: 'Incline Barbell Bench Press', alt: 'chest press upper', g: 'Chest', m: 'Upper chest, front delts, triceps', clip: 'incline_barbell_bench_press', lvl: 'All levels',
      how: ['Set the bench to about 30 degrees.', 'Lower to your upper chest, just below your collarbone.', 'Press straight up over your shoulders.'],
      f: G('bar', 'over', 'press', 0.29, 'JUST UNDER 1.5x'), w: 'A touch narrower than your flat bench, so your forearms stay straight up and down.', a: T.press, st: T.wPress,
      body: 'Shoulder blades pinched, hips on the seat, feet flat. Keep the bar over your upper chest, not your belly.', bad: ['Bench set too steep: it turns into a shoulder press.', 'Hips lifting off the seat.', 'Lifting heavy with no spotter or safety arms.'] },
    { id: 'paused-bench', name: 'Paused Barbell Bench Press', alt: 'chest press pause', g: 'Chest', m: 'Chest, triceps, control', clip: 'paused_barbell_bench_press', lvl: 'Intermediate',
      how: ['Lower with control to your chest.', 'Hold still for one to two seconds. Stay tight.', 'Press up hard without bouncing.'],
      f: G('bar', 'over', 'press', 0.30, '1.5x SHOULDERS'), w: 'Use your flat bench grip, about 1.5 times shoulder width.', a: T.press, st: T.wPress,
      body: 'Stay braced through the pause: shoulder blades pinched, legs driving into the floor.', bad: ['Relaxing on your chest during the pause.', 'Using your touch-and-go weight. Start lighter.', 'Benching heavy with no spotter or safety arms.'] },
    { id: 'floor-press', name: 'Barbell Floor Press', alt: 'chest triceps press', g: 'Chest', m: 'Triceps, chest', clip: 'barbell_floor_press', lvl: 'Intermediate',
      how: ['Lie on the floor, knees bent.', 'Lower until your upper arms touch down gently.', 'Pause, then press to straight arms.'],
      f: G('bar', 'over', 'press', 0.27, 'JUST WIDER THAN SHOULDERS'), w: 'Slightly wider than shoulder width. The floor stops your elbows, which is easier on many shoulders.', a: T.press, st: T.wPress,
      body: 'Elbows about 45 degrees from your sides. Have a spotter or low rack hand you the bar.', bad: ['Dropping your elbows into the floor.', 'Flaring your elbows straight out.', 'Trying to lift a heavy bar into place alone.'] },
    { id: 'decline-bench', name: 'Decline Barbell Bench Press', alt: 'chest press', g: 'Chest', m: 'Lower chest, triceps', clip: 'decline_barbell_bench_press', lvl: 'Intermediate',
      how: ['Lock your legs in before you lie back.', 'Lower to your lower chest.', 'Press straight up. Rack with a spotter.'],
      f: G('bar', 'over', 'press', 0.30, '1.5x SHOULDERS'), w: 'Same width as your flat bench: about 1.5 times shoulder width.', a: T.press, st: T.wPress,
      body: 'Legs locked in, shoulder blades pinched, and always use a spotter: the bar travels over your neck and face.', bad: ['Thumbless grip on a decline is never worth it.', 'Unracking alone.', 'Bouncing the bar off your ribs.'] },
    { id: 'pin-press', name: 'Barbell Pin Press', alt: 'rack press', g: 'Chest', m: 'Triceps, chest, lockout strength', clip: 'barbell_pin_press', lvl: 'Intermediate',
      how: ['Set the pins at your sticking point.', 'Let the bar settle dead still on the pins.', 'Press hard from a full stop.'],
      f: G('bar', 'over', 'press', 0.30, '1.5x SHOULDERS'), w: 'Use your bench press grip, about 1.5 times shoulder width.', a: T.press, st: T.wPress,
      body: 'Get tight before every rep: the bar starts from a dead stop, so brace first, then press.', bad: ['Bouncing the bar off the pins.', 'Losing your shoulder blade position between reps.', 'Pins set so low that your shoulders roll forward.'] },
    { id: 'overhead-press', name: 'Standing Overhead Press', alt: 'military shoulder press', g: 'Shoulders', m: 'Shoulders, triceps, core', clip: 'standing_barbell_overhead_press', lvl: 'All levels',
      how: ['Start with the bar on your collarbone.', 'Press up close to your face.', 'Finish with the bar over mid-foot, head through.'],
      f: G('bar', 'over', 'press', 0.235, 'JUST OUTSIDE SHOULDERS'), w: 'Hands just outside your shoulders so your forearms are vertical from the front.', a: T.press, st: T.wPress,
      body: 'Squeeze your glutes and brace your abs so your lower back doesn\'t arch.', bad: ['Leaning back into a standing incline press.', 'Pressing the bar out in front of you.', 'Wrists folded back under the load.'] },
    { id: 'push-press', name: 'Barbell Push Press', alt: 'shoulder power', g: 'Shoulders', m: 'Shoulders, triceps, legs', clip: 'barbell_push_press', lvl: 'Intermediate',
      how: ['Dip a few inches, straight down.', 'Drive up hard through your legs.', 'Punch the bar to lockout and lower with control.'],
      f: G('bar', 'over', 'press', 0.235, 'JUST OUTSIDE SHOULDERS'), w: 'Hands just outside your shoulders.', a: T.press, st: T.wPress,
      body: 'Keep your heels down and chest tall in the dip. The power comes from your legs.', bad: ['Tipping forward in the dip.', 'Pressing before your legs finish driving.', 'Catching with loose elbows.'] },
    { id: 'behind-neck-press', name: 'Behind-the-Neck Press', alt: 'shoulder press', g: 'Shoulders', m: 'Shoulders, upper back', clip: 'behind_the_neck_barbell_press', lvl: 'Advanced',
      how: ['Start light, bar on your upper traps.', 'Press straight up.', 'Lower only as far as you can without your head jutting forward.'],
      f: G('bar', 'over', 'press', 0.33, 'WIDER THAN A PRESS'), w: 'Wider than your normal press, so your elbows sit under the bar.', a: T.press, st: T.wPress,
      body: 'This one needs very good shoulder mobility. If it pinches, stop and use the Standing Overhead Press.', bad: ['Pushing your head forward to make room.', 'Going heavy before you own the range.', 'Working through shoulder pain.'] },
    { id: 'bradford-press', name: 'Bradford Press', alt: 'front to back press', g: 'Shoulders', m: 'Shoulders', clip: 'barbell_bradford_press', lvl: 'Advanced',
      how: ['Press just high enough to clear your head.', 'Lower behind to ear level.', 'Travel back over to the front. That\'s one rep.'],
      f: G('bar', 'over', 'press', 0.285, 'WIDER THAN SHOULDERS'), w: 'A little wider than shoulder width.', a: T.press, st: T.wPress,
      body: 'Go light and smooth. Stop at ear level behind your head, not on your neck.', bad: ['Clipping your head by rushing.', 'Dropping the bar too low behind you.', 'Using press weight on a control exercise.'] },
    { id: 'skull-crusher', name: 'EZ-Bar Skull Crusher', alt: 'lying triceps extension', g: 'Arms', m: 'Triceps', clip: 'ez_bar_skull_crusher', lvl: 'All levels',
      how: ['Start with your arms straight over your shoulders.', 'Bend only at your elbows.', 'Lower just behind your head, then extend.'],
      f: G('ez', 'over', 'press', 0.155, 'INNER ANGLES'), w: 'Take the inner angled grips. The bend lets your wrists sit in a natural position.', a: T.press, st: T.wPress,
      body: 'Keep your upper arms still and your elbows pointing at the ceiling, not flaring out.', bad: ['Elbows drifting wide.', 'Turning it into a press.', 'Lowering fast toward your face.'] },
    { id: 'deadlift', name: 'Barbell Deadlift', alt: 'conventional pull', g: 'Back', m: 'Glutes, hamstrings, back', clip: 'barbell_deadlift_side', lvl: 'All levels',
      how: ['Bar over mid-foot, shins close.', 'Pull the slack out, then push the floor away.', 'Stand tall. Lower by sending your hips back.'],
      f: G('bar', 'over', 'hang', 0.235, 'JUST OUTSIDE LEGS'), w: 'Hands just outside your legs, arms hanging straight down.', a: T.pull, st: T.wPull,
      body: 'Flat back, chest up, big breath, brace. The bar stays touching your legs the whole way.', bad: ['Rounding your lower back.', 'Jerking the bar off the floor with bent arms.', 'Leaning back at the top.'] },
    { id: 'hex-deadlift', name: 'Hex Bar Deadlift', alt: 'trap bar pull', g: 'Legs', m: 'Quads, glutes, back', clip: 'barbell_deadlift_front', lvl: 'Beginner friendly',
      how: ['Stand in the centre of the bar.', 'Hips down, chest up, grab the handles.', 'Push the floor away and stand tall.'],
      f: G('hex', 'neutral', 'hang', 0.31, 'CENTRE OF HANDLES'), w: 'Grab the exact centre of each handle so the bar doesn\'t tip forward or back.', a: 'Palms face each other. Set the handle where your fingers meet your palm.', st: T.wPull,
      body: 'Feet hip-width, back flat, shoulders over the handles.', bad: ['Off-centre hands: the bar tips.', 'Knees caving in as you stand.', 'Dropping your chest before the bar moves.'] },
    { id: 'farmer-walk', name: 'Hex Bar Farmer Walk', alt: 'carry loaded', g: 'Legs', rl: 'Steps', m: 'Grip, core, traps, legs', clip: 'hex_bar_farmer_walk', clip2: 'hex_bar_farmer_walk_front', lvl: 'Beginner friendly',
      how: ['Deadlift the bar up with a flat back.', 'Walk tall with short, quick steps.', 'Stop fully before you set it down.'],
      f: G('hex', 'neutral', 'hang', 0.31, 'CENTRE OF HANDLES'), w: 'Grab the exact centre of each handle so the bar stays level while you walk.', a: 'Palms face each other. Set the handle where your fingers meet your palm.', st: T.wPull,
      body: 'Ribs down, shoulders back, eyes ahead. Clear your path before you start.', bad: ['Leaning side to side.', 'Long steps that make the bar swing.', 'Dropping it when your grip fades.'] },
    { id: 'hex-shrug', name: 'Hex Bar Shoulder Shrug', alt: 'trap bar traps', g: 'Back', m: 'Upper traps, grip', clip: 'hex_bar_shrug', lvl: 'Beginner friendly',
      how: ['Stand tall with the bar at arm\'s length.', 'Lift your shoulders straight up toward your ears.', 'Hold for a second, then lower slowly.'],
      f: G('hex', 'neutral', 'hang', 0.31, 'CENTRE OF HANDLES'), w: 'Centre of each handle, arms hanging straight.', a: 'Palms face each other. Set the handle where your fingers meet your palm.', st: T.wPull,
      body: 'Knees soft, abs braced, neck long. Only your shoulders move.', bad: ['Rolling your shoulders in circles.', 'Bending your elbows to help.', 'Poking your head forward.'] },
    { id: 'rack-pull', name: 'Barbell Rack Pull', alt: 'partial deadlift', g: 'Back', m: 'Upper back, glutes, grip', clip: 'barbell_rack_pull', lvl: 'Intermediate',
      how: ['Set the bar just below or at your knees.', 'Hinge, brace and pull tight.', 'Drive your hips through and stand tall.'],
      f: G('bar', 'over', 'hang', 0.235, 'JUST OUTSIDE LEGS'), w: 'Hands just outside your legs.', a: T.pull, st: T.wPull,
      body: 'Shoulders slightly in front of the bar, back flat, lats squeezed.', bad: ['Loading far past what you can hold with a flat back.', 'Bouncing the bar on the rack.', 'Shrugging or leaning back at the top.'] },
    { id: 'bent-row', name: 'Bent-Over Barbell Row', alt: 'barbell row', g: 'Back', m: 'Lats, mid back, biceps', clip: 'bent_over_barbell_row', clip2: 'bent_over_barbell_row_front', lvl: 'Intermediate',
      how: ['Hinge until your chest is near parallel.', 'Pull to your lower ribs.', 'Lower until your arms are straight.'],
      f: G('bar', 'over', 'hang', 0.255, 'JUST WIDER THAN SHOULDERS'), w: 'Slightly wider than shoulder width, so your elbows can drive back past your ribs.', a: T.pull, st: T.wPull,
      body: 'Hold the hinge still, back flat, knees soft. Lead with your elbows, not your hands.', bad: ['Standing up a little more every rep.', 'Rounding your back.', 'Curling the bar with your wrists.'] },
    { id: 'pendlay-row', name: 'Pendlay Row', alt: 'dead stop barbell row', g: 'Back', m: 'Upper back, lats, power', clip: 'pendlay_row', lvl: 'Intermediate',
      how: ['Start every rep with the bar still on the floor.', 'Pull fast to your lower chest.', 'Return it to the floor and reset.'],
      f: G('bar', 'over', 'hang', 0.27, 'WIDER THAN SHOULDERS'), w: 'A little wider than shoulder width, so your elbows can travel past your body.', a: T.pull, st: T.wPull,
      body: 'Back flat and close to parallel with the floor. Brace again before each pull.', bad: ['Standing up to cheat the bar higher.', 'Rounding your back to reach the floor.', 'Bouncing the plates.'] },
    { id: 'underhand-row', name: 'Underhand Barbell Row', alt: 'reverse grip row', g: 'Back', m: 'Lats, biceps, mid back', clip: 'underhand_barbell_row', lvl: 'Intermediate',
      how: ['Hinge forward with a flat back.', 'Pull to your belly button, elbows close.', 'Lower until your arms are straight.'],
      f: G('bar', 'under', 'hang', 0.20, 'SHOULDER WIDTH'), w: 'Shoulder width with your palms facing forward.', a: 'Palms up. Let the bar sit across your palm near the base of your fingers.', st: 'Keep your wrists straight and pull with your elbows, not your biceps.',
      body: 'Torso a little higher than a normal row. Elbows brush your sides.', bad: ['Jerking heavy weight: it strains your biceps.', 'Curling the bar up with your wrists.', 'Rounding your lower back.'] },
    { id: 'chest-row', name: 'Chest-Supported Barbell Row', alt: 'incline seal row', g: 'Back', m: 'Mid back, lats, rear delts', clip: 'chest_supported_barbell_row', clip2: 'chest_supported_barbell_row_front', lvl: 'Beginner friendly',
      how: ['Lie chest-down on the bench, feet planted.', 'Row until your shoulder blades squeeze.', 'Lower all the way down.'],
      f: G('bar', 'over', 'hang', 0.27, 'WIDER THAN SHOULDERS'), w: 'A little wider than shoulder width.', a: T.pull, st: T.wPull,
      body: 'Keep your chest glued to the pad. The bench takes the load off your lower back.', bad: ['Lifting your chest off the pad.', 'Half reps at the bottom.', 'Craning your neck up.'] },
    { id: 'squat', name: 'Barbell Squat', alt: 'back squat', g: 'Legs', m: 'Quads, glutes, core', clip: 'barbell_squat', lvl: 'All levels',
      how: ['Brace, then sit down between your hips.', 'Go as low as you can with a flat back.', 'Drive up through your whole foot.'],
      f: G('bar', 'over', 'press', 0.29, 'JUST OUTSIDE SHOULDERS', { lean: 0 }), w: 'Hands as close to your shoulders as your mobility allows. Closer hands build a tighter shelf for the bar.', a: 'Rest the bar on the muscle of your upper back, never on your neck. Your hands only hold it in place.', st: 'Keep your wrists as straight as you can, elbows under the bar. Your back carries the weight, not your wrists.',
      body: 'Feet about shoulder-width, toes slightly out, knees tracking over your toes.', bad: ['Bar resting on your neck bone.', 'Knees caving in.', 'Heels lifting off the floor.'] },
    { id: 'sumo-squat', name: 'Barbell Sumo Squat', alt: 'wide squat', g: 'Legs', m: 'Inner thighs, glutes, quads', clip: 'barbell_sumo_squat', lvl: 'Intermediate',
      how: ['Take a wide stance, toes turned out.', 'Sit straight down between your knees.', 'Push the floor apart to stand.'],
      f: G('bar', 'over', 'press', 0.29, 'JUST OUTSIDE SHOULDERS'), w: 'Hands just outside your shoulders, pulled in tight.', a: 'Rest the bar on the muscle of your upper back, never on your neck.', st: 'Wrists as straight as you can, elbows under the bar.',
      body: 'Feet well outside your shoulders. Your knees must point the same way as your toes.', bad: ['Knees dropping inward.', 'Folding forward.', 'Stance so wide you can\'t keep your feet flat.'] },
    { id: 'lunge', name: 'Barbell Lunge', alt: 'split step', g: 'Legs', m: 'Quads, glutes, balance', clip: 'barbell_lunge', lvl: 'Intermediate',
      how: ['Take a long, steady step forward.', 'Drop your back knee toward the floor.', 'Push through your front foot to return.'],
      f: G('bar', 'over', 'press', 0.29, 'JUST OUTSIDE SHOULDERS'), w: 'Hands just outside your shoulders, squeezing the bar into your back.', a: 'Rest the bar on the muscle of your upper back, never on your neck.', st: 'Wrists as straight as you can, elbows under the bar.',
      body: 'Stand tall. Step on two rails, not a tightrope, so you stay balanced.', bad: ['Front knee collapsing inward.', 'Slamming your back knee.', 'Starting too heavy: learn it with an empty bar.'] },
    { id: 'preacher-curl', name: 'EZ-Bar Preacher Curl', alt: 'biceps curl', g: 'Arms', m: 'Biceps', clip: 'ez_bar_preacher_curl', lvl: 'All levels',
      how: ['Upper arms flat on the pad.', 'Curl without lifting your elbows.', 'Lower slowly to a soft bend.'],
      f: G('ez', 'under', 'hang', 0.155, 'INNER ANGLES'), w: 'Take the inner angled grips, thumbs higher than your little fingers.', a: 'Let the bend of the bar sit across your palm. It takes the twist out of your wrists.', st: T.wCurl,
      body: 'Armpits tight to the top of the pad, chest against it.', bad: ['Snapping your elbows straight at the bottom.', 'Lifting off the seat.', 'Wrists falling back.'] },
    { id: 'standing-curl', name: 'Standing Barbell Curl', alt: 'biceps curl', g: 'Arms', m: 'Biceps', clip: 'standing_barbell_curl', lvl: 'All levels',
      how: ['Elbows pinned to your sides.', 'Curl to shoulder height.', 'Lower slowly all the way down.'],
      f: G('bar', 'under', 'hang', 0.20, 'SHOULDER WIDTH'), w: 'Shoulder width, palms facing forward, arms hanging naturally.', a: T.curl, st: T.wCurl,
      body: 'Glutes tight, ribs down. Your body stays still.', bad: ['Swinging your hips to start the rep.', 'Elbows drifting forward.', 'Cutting the bottom of the rep short.'] },
    { id: 'wide-curl', name: 'Wide-Grip Barbell Curl', alt: 'biceps curl', g: 'Arms', m: 'Biceps, short head', clip: 'wide_grip_barbell_curl', lvl: 'All levels',
      how: ['Take a wide grip, elbows by your ribs.', 'Curl up without swinging.', 'Lower for a slow count of three.'],
      f: G('bar', 'under', 'hang', 0.27, 'WIDER THAN SHOULDERS'), w: 'Hands a few inches outside your shoulders. If your wrists or elbows ache, bring them in.', a: T.curl, st: T.wCurl,
      body: 'Keep your elbows by your sides even though your hands are wide.', bad: ['Going so wide that your wrists twist.', 'Leaning back.', 'Letting your elbows flare out.'] },
    { id: 'reverse-curl', name: 'Reverse Barbell Curl', alt: 'forearm overhand curl', g: 'Arms', m: 'Forearms, brachialis', clip: 'reverse_barbell_curl', lvl: 'All levels',
      how: ['Grip overhand, palms facing your thighs.', 'Curl up, knuckles to the ceiling.', 'Lower slowly.'],
      f: G('bar', 'over', 'hang', 0.20, 'SHOULDER WIDTH'), w: 'Shoulder width, palms down.', a: 'Overhand grip: the bar sits across the base of your fingers.', st: 'Keep your knuckles in line with your forearms. Don\'t let your wrists droop.',
      body: 'Elbows still, body still. Use about half to two thirds of your normal curl weight.', bad: ['Wrists drooping under the bar.', 'Swinging to get it up.', 'Starting too heavy.'] },
    { id: 'drag-curl', name: 'Barbell Drag Curl', alt: 'biceps curl', g: 'Arms', m: 'Biceps, long head', clip: 'barbell_drag_curl', lvl: 'All levels',
      how: ['Start with the bar on your thighs.', 'Drag it up your body, elbows going back.', 'Stop at your lower chest. Lower the same way.'],
      f: G('bar', 'under', 'hang', 0.20, 'SHOULDER WIDTH'), w: 'Shoulder width, arms hanging straight down.', a: T.curl, st: T.wCurl,
      body: 'Stand tall. The bar touches your shirt the whole way up.', bad: ['Letting the bar swing away from you.', 'Shrugging the weight up.', 'Going as heavy as a normal curl.'] },
    { id: 'close-curl', name: 'Close-Grip Barbell Curl', alt: 'biceps curl narrow', g: 'Arms', m: 'Biceps', clip: 'close_grip_barbell_curl', lvl: 'All levels',
      how: ['Elbows pinned to your sides.', 'Curl to shoulder height.', 'Lower for a slow count of three.'],
      f: G('bar', 'under', 'hang', 0.125, 'INSIDE SHOULDERS'), w: 'Hands inside shoulder width, about 25 cm apart. If your wrists ache, go wider or use the EZ bar.', a: T.curl, st: T.wCurl,
      body: 'Ribs down, glutes tight, no swinging.', bad: ['Rocking your hips to start the rep.', 'Elbows drifting forward.', 'Hands so close that your wrists twist.'] },
    { id: 'rdl', name: 'Romanian Deadlift', alt: 'hinge hamstring', g: 'Legs', m: 'Hamstrings, glutes', clip: 'romanian_deadlift', lvl: 'All levels',
      how: ['Start standing with the bar at your hips.', 'Push your hips back, soft knees.', 'Stop when your hamstrings are tight, then stand.'],
      f: G('bar', 'over', 'hang', 0.235, 'JUST OUTSIDE LEGS'), w: 'Hands just outside your legs.', a: T.pull, st: T.wPull,
      body: 'Slide the bar down your thighs with a flat back. The stretch sets your depth, not the floor.', bad: ['Squatting it down.', 'Bar drifting away from your legs.', 'Rounding to reach lower.'] },
    { id: 'plank', name: 'Plank', g: 'Core', c: K, t: 'sec', m: 'Core', clip: 'plank', f: { bar: 'none', noHands: true }, bad: ['Hips sagging toward the floor: it loads your lower back.', 'Hips piked up in the air.', 'Holding your breath.', 'Looking up and cranking your neck.'], lvl: 'All levels', how: ['Elbows under shoulders.', 'Squeeze glutes and abs.', 'Hold a straight line and breathe.'], ic: [8, 19, 'M10 22l22 4M12 22v8M30 26v8', '#FFB347'] },
    { id: 'row-erg', name: 'Row Erg Intervals', g: 'Cardio', c: C, t: 'min', m: 'Full body cardio', lvl: 'All levels', how: ['Legs, then back, then arms.', 'Reverse it on the way in.'], ic: [20, 10, 'M20 13v11M20 17l-6 5M20 17l6 5M20 24l-5 10M20 24l5 10', '#4CB8FF'] },
    { id: 'treadmill', name: 'Treadmill Run', g: 'Cardio', c: C, t: 'min', m: 'Cardio', lvl: 'All levels', how: ['Warm up for 5 minutes.', 'Hold a pace you can keep.'], ic: [22, 9, 'M21 13l-2 10M19 23l-6 9M19 23l7 5M26 28l-1 6M21 16l-7 3M21 16l7-2', '#4CB8FF'] },
    { id: 'hip-flow', name: 'Hip Mobility Flow', g: 'Recovery', c: R, t: 'min', m: 'Hips, lower back', clip: 'hip_mobility_flow', lvl: 'All levels', how: ['Move slowly and breathe.', 'Never push into sharp pain.'], ic: [20, 10, 'M20 13v11M20 17l-6 5M20 17l6 5M20 24l-5 10M20 24l5 10', '#7EE2A8'] }
  ];
  X.forEach(function (x) { x.c = x.c || S; if (x.f) x.wrap = T.wrap; });
  var by = {}; X.forEach(function (x) { by[x.id] = x; });
  function d(id, sets, reps, rest) { return { id: id, sets: sets, reps: reps, rest: rest }; }
  var PROGRAMS = [
    { id: 'ppl', name: 'Push Pull Legs', kick: '3 TO 6 DAYS A WEEK', tag: 'Each day trains muscles that work together.', c: '#FF5A36', days: [
      { name: 'Push', sub: 'Chest, shoulders, triceps', ex: [d('flat-bench', 4, 8, 120), d('incline-bench', 3, 10, 90), d('overhead-press', 3, 8, 120), d('skull-crusher', 3, 10, 75)] },
      { name: 'Pull', sub: 'Back and biceps', ex: [d('deadlift', 3, 5, 180), d('bent-row', 4, 8, 120), d('chest-row', 3, 10, 90), d('standing-curl', 3, 10, 75), d('hex-shrug', 3, 12, 60)] },
      { name: 'Legs', sub: 'Quads, glutes, hamstrings', ex: [d('squat', 4, 6, 150), d('hex-deadlift', 3, 6, 150), d('lunge', 3, 10, 90), d('sumo-squat', 3, 10, 90)] } ] },
    { id: 'full', name: 'Full Body', kick: '2 TO 3 DAYS A WEEK', tag: 'Everything, every session. Great if you\'re new or short on time.', c: '#1F8FFF', days: [
      { name: 'Day A', sub: 'Squat focus', ex: [d('squat', 3, 6, 150), d('flat-bench', 3, 8, 120), d('chest-row', 3, 10, 90), d('plank', 3, 40, 60)] },
      { name: 'Day B', sub: 'Pull focus', ex: [d('hex-deadlift', 3, 6, 150), d('push-press', 3, 6, 120), d('bent-row', 3, 8, 120), d('close-curl', 2, 12, 60)] },
      { name: 'Day C', sub: 'Balance', ex: [d('lunge', 3, 10, 90), d('pin-press', 3, 6, 120), d('rack-pull', 3, 6, 150), d('skull-crusher', 2, 12, 60)] } ] }
  ];
  function search(q, cat) {
    var ws = (q || '').toLowerCase().split(/[\s-]+/).filter(Boolean);
    return X.filter(function (x) {
      if (cat && cat !== 'All' && x.g !== cat && x.c !== cat) return false;
      var t = (x.name + ' ' + x.m + ' ' + x.g + ' ' + (x.alt || '') + ' ' + x.lvl).toLowerCase().replace(/-/g, ' ');
      return ws.every(function (w) { return t.indexOf(w) >= 0; });
    });
  }
  var BASE = 'exercises/';
  window.RS_X = { list: X, get: function (id) { return by[id]; }, PROGRAMS: PROGRAMS, search: search, cats: ['All', 'Chest', 'Back', 'Shoulders', 'Arms', 'Legs', 'Core', 'Cardio', 'Recovery'],
    clip: function (n) { return BASE + n + '.mp4'; }, small: function (n) { return BASE + n + '_s.mp4'; }, poster: function (n) { return BASE + n + '.webp'; },
    /* keeps a muted looping video playing only while it is on screen */
    play: function (el) {
      if (!el || el.__rs) { if (el && el.__src !== el.getAttribute('src')) { el.__src = el.getAttribute('src'); el.muted = true; var q = el.play(); q && q.catch(function () {}); } return; }
      el.__rs = 1; el.__src = el.getAttribute('src'); el.muted = true; el.defaultMuted = true; el.playsInline = true;
      if (window.matchMedia && matchMedia('(prefers-reduced-motion: reduce)').matches) return;
      if (window.IntersectionObserver) { new IntersectionObserver(function (e) { if (e[0].isIntersecting) { var p = el.play(); p && p.catch(function () {}); } else el.pause(); }, { rootMargin: '80px' }).observe(el); } else { var p = el.play(); p && p.catch(function () {}); }
    } };
})();
/* Full body guide: which 3D movement each lift uses and what each step says. */
(function () {
  var X = window.RS_X;
  var AV = { hips: 'If your hips lift off the bench you lose your base and strain your lower back. If they come up, the weight is too heavy.', cave: 'If your knees fall inward, push them out over your toes. If they still cave, take weight off.', round: 'Don\'t let your back round. Stop the set, reset your back, or take weight off.', lean: 'Leaning back to finish a rep puts the load on your lower back. Use less weight and stay tall.', flare: 'Don\'t let your elbows drift out wide. Keep them in so your shoulders stay comfortable.' };
  var FEET = 'Feet flat and hip width apart, toes slightly out. Spread the weight over your heel, big toe and little toe.';
  var blades = ['Blades', 'Blades back and down', 'Pinch your shoulder blades together, then slide them down toward your back pockets. Hold them there for the whole set.'];
  function bench(o) {
    return [['Feet', 'Plant your feet', o.feet || 'Feet flat, wider than your hips, under or just behind your knees. Push the floor away through your whole foot, heels down.'], blades,
      ['Arch', 'Small, tight arch', o.arch || 'Lift your chest toward the bar. Keep your hips, upper back and head on the bench, with a small gap under your lower back.'],
      ['Elbows', 'Elbows at 45 to 70°', 'Tuck your elbows a little. Straight out to the sides is hard on your shoulders.'], ['Rep', 'The full rep', o.rep], ['Avoid', o.floor ? 'Hips off the floor' : 'Hips off the bench', o.floor ? 'Keep your hips and upper back on the floor. If they lift, the weight is too heavy.' : AV.hips]];
  }
  function squat(feet, rep) { return [['Feet', 'Set your stance', feet], ['Brace', 'Big breath, brace', 'Breathe into your belly and tighten all the way around, like you\'re about to be poked. Hold it through the rep.'], ['Knees', 'Knees follow your toes', 'Push your knees out in the same direction as your toes as you sit down.'], ['Rep', 'The full rep', rep], ['Avoid', 'Knees caving in', AV.cave]]; }
  function hinge(feet, back, lats, rep) { return [['Feet', 'Set your feet', feet], ['Back', 'Long, flat back', back], ['Lats', 'Squeeze your armpits', lats], ['Rep', 'The full rep', rep], ['Avoid', 'Rounding your back', AV.round]]; }
  function row(back, rep) { return [['Feet', 'Set your feet', FEET], ['Back', 'Long, flat back', back], ['Blades', 'Blades back and down', 'Let your shoulder blades reach at the bottom, then pull them back and down as your elbows drive behind you.'], ['Rep', 'The full rep', rep], ['Avoid', 'Rounding your back', AV.round]]; }
  function stand(rep, avoid) { return [['Feet', 'Plant your feet', FEET], ['Core', 'Glutes tight, ribs down', 'Squeeze your glutes and pull your ribs down so your lower back stays neutral.'], ['Rep', 'The full rep', rep], ['Avoid', 'Leaning back', avoid || AV.lean]]; }
  var CURL = 'Elbows stay by your sides. Curl up, squeeze, then lower slowly until your arms are straight.';
  var HD = 'Hip width, bar over the middle of your foot, about 2 cm from your shins. Toes slightly out.';
  var B = {
    'flat-bench': ['bench', bench({ rep: 'Lower to your lower chest with control. Drive up and slightly back until the bar is over your shoulders.' })],
    'incline-bench': ['incline', bench({ arch: 'Chest up, hips down on the seat. The bench supports you, so your arch is smaller than on a flat bench.', rep: 'Lower to your upper chest, then press straight up over your shoulders.' })],
    'paused-bench': ['bench', bench({ rep: 'Lower to your chest and stop dead for a second. Stay tight, then drive up.' }), { pause: 1 }],
    'pin-press': ['bench', bench({ rep: 'Let the bar settle on the pins, stay tight, then drive up from a dead stop.' }), { pause: 1 }],
    'floor-press': ['floor', bench({ floor: 1, feet: 'Knees bent, feet flat on the floor and a little wider than your hips.', arch: 'Chest up, blades pinned to the floor. Only a small gap under your lower back.', rep: 'Lower until the backs of your arms touch the floor softly, pause, then press up.' })],
    'decline-bench': ['decline', [['Legs', 'Lock your legs in', 'Hook your legs firmly under the pads before you take the bar, so you can\'t slide.'], blades, ['Rep', 'The full rep', 'Lower to your lower chest, then press up over your shoulders. Use a spotter.'], ['Avoid', 'Elbows flared', AV.flare]]],
    'skull-crusher': ['skull', [['Feet', 'Plant your feet', 'Feet flat on the floor so you stay steady on the bench.'], blades, ['Rep', 'The full rep', 'Upper arms stay still. Bend at your elbows and lower the bar just behind your head, then straighten.'], ['Avoid', 'Elbows flared', 'Keep your elbows pointing at the ceiling. If they drift out wide, use less weight.']]],
    'squat': ['squat', squat('About shoulder width, toes turned out 15 to 30°. Weight over your whole foot.', 'Sit down between your hips until your thighs are about level or lower, then drive up. The bar stays over mid-foot.'), { stance: 'SHOULDER WIDTH' }],
    'sumo-squat': ['sumo', squat('Wider than your shoulders, toes turned out about 40°. Go only as wide as your hips are comfortable.', 'Sit straight down with your chest up, knees out over your toes, then drive up.'), { stance: 'WIDER THAN SHOULDERS' }],
    'lunge': ['lunge', [['Feet', 'Stand on two rails', 'Step long, but keep your feet hip width apart like you\'re on train tracks. Front foot flat, back heel up.'], ['Brace', 'Big breath, brace', 'Stand tall and tighten your middle before you drop down.'], ['Rep', 'The full rep', 'Drop straight down until your back knee is just off the floor. Push up through your front foot.'], ['Avoid', 'Knee caving in', AV.cave]]],
    'deadlift': ['deadlift', hinge(HD, 'Push your hips back, chest up, and make one straight line from your head to your hips.', 'Squeeze your armpits to pull the bar in close. Take the slack out of the bar before it leaves the floor.', 'Push the floor away. The bar slides up your legs. Stand tall, then lower it the same way.')],
    'hex-deadlift': ['hex', hinge('Stand in the centre of the bar, feet hip width apart.', 'Chest up, hips back, one straight line from your head to your hips.', 'Squeeze your armpits and pull your shoulders down before you lift.', 'Push the floor away and stand tall. Lower it with control.')],
    'rack-pull': ['rack', hinge(HD, 'Hips back and chest up, the same back position as a deadlift.', 'Squeeze your armpits to keep the bar against your legs.', 'Drive your hips forward and stand tall. Don\'t lean back at the top.')],
    'rdl': ['rdl', hinge('Hip width, bar against your thighs, weight over the middle of your foot.', 'Push your hips straight back with soft knees. Your back stays flat the whole time.', 'Squeeze your armpits so the bar stays touching your legs.', 'Lower until you feel your hamstrings stretch, then drive your hips forward.')],
    'bent-row': ['row', row('Hinge at your hips with soft knees and hold your back flat. Don\'t stand up as you row.', 'Pull to your lower ribs, squeeze, then lower until your arms are straight.')],
    'plank': ['plank', [['Elbows', 'Elbows under shoulders', 'Start on your knees with your forearms flat. Stack each elbow straight under its shoulder, fists lined up in front.'], ['Legs', 'Toes down, knees up', 'Tuck your toes, lift your knees and push your heels back until your legs are long and tight.'], ['Brace', 'Squeeze everything', 'Tighten your glutes and abs like someone is about to poke your stomach. Keep breathing.'], ['Hold', 'Hold a straight line', 'Head, hips and heels in one line. Hold for 10 seconds, breathing slowly. Add time as it gets easier.'], ['Avoid', 'Hips sagging', 'When your hips drop, your lower back takes the load. Squeeze your glutes to lift them, or rest and go again.']]],
    'chest-row': ['chestrow', [['Feet', 'Dig your toes in', 'Lie chest-down with your legs long behind you. Push the balls of your feet into the floor so you can\'t slide.'], ['Blades', 'Blades back and down', 'Let your shoulder blades reach at the bottom, then pull them back and down as your elbows drive behind you.'], ['Rep', 'The full rep', 'Chest stays on the pad. Drive your elbows back until your blades squeeze, then lower until your arms are straight.'], ['Avoid', 'Chest off the pad', 'If your chest lifts to finish the rep, your lower back is helping. Keep your chest on the pad or take weight off.']]],
    'pendlay-row': ['pendlay', row('Hinge until your back is close to level with the floor, and hold it there.', 'Every rep starts from a dead stop on the floor. Pull fast to your lower chest.')],
    'underhand-row': ['urow', row('Hinge at your hips a little more upright than a normal row, back flat.', 'Pull to your belly button with your elbows close, squeeze, then lower.')],
    'overhead-press': ['press', stand('Press straight up, moving your head out of the way, then finish with the bar over the middle of your foot.')],
    'push-press': ['pushpress', stand('Dip a few centimetres with your heels down, drive up hard with your legs, then finish with your arms.')],
    'behind-neck-press': ['behind', stand('Lower only to ear level, or as far as feels easy, then press up. Skip this one if your shoulders pinch.')],
    'standing-curl': ['curl', stand(CURL)], 'wide-curl': ['curl', stand(CURL)], 'close-curl': ['curl', stand(CURL)], 'reverse-curl': ['rcurl', stand('Palms down, elbows by your sides. Curl up, then lower slowly.')],
    'drag-curl': ['drag', stand('Drag the bar up your body as your elbows move back behind you, then lower it the same way.')],
    'hex-shrug': ['shrug', stand('Lift your shoulders straight up toward your ears, hold a second, then lower slowly. Don\'t roll them.', 'Stay tall. Leaning back to move the weight puts it on your lower back.')],
    'farmer-walk': ['carry', stand('Walk with short, steady steps. Shoulders down, eyes ahead.', 'Stay tall as you walk. If you start leaning back, the weight is too heavy.')]
  };
  X.body = function (id) { var b = B[id]; if (!b || !X.get(id)) return null; var cfg = { lift: b[0] }; for (var k in b[2] || {}) cfg[k] = b[2][k]; return { cfg: cfg, steps: b[1] }; };
})();
