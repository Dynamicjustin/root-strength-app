import json
A=json.load(open('anchors.json'));SZ=json.load(open('posesize.json'));M=json.load(open('acc/meta.json'))
out={};same={}
for k,d in A.items():
    sp,st,p=k.split('_')
    if st=='mystic': out[f'mystic_{p}']=d
    else: out[k]=d
L='''oak_crown|Hammered from the heart of the first oak. It sits heavier on those who have not earned it.
oak_armour|Heartwood plates, ringed like the tree they came from: one ring for every hard winter.
oak_amulet|An acorn of living amber. Hold it before a heavy lift and it hums.
oak_blade|A colossus carved this edge from a lightning-struck trunk and never needed another.
oak_shield|The great tree on its face still grows. New branches appear after every battle.
oak_gauntlets|Iron over oak over will. Bars bend before these do.
oak_greaves|Boulders taught them how to stand still.
oak_cloak|Woven from a whole autumn, so the grove always walks behind you.
oak_ring|The seal of the Colossi, pressed into bark to mark a promise of strength.
oak_lantern|A slow golden flame, lit once and never let out.
poplar_crown|The tallest leaves in the forest, gathered where only the wind can reach.
poplar_armour|Light as breath and shaped to let the headwind slide by.
poplar_amulet|It beats in time with a steady runner's heart.
poplar_blade|Thin, quick and tireless. It has never been seen at rest.
poplar_shield|Turn it into the wind and it sings the road ahead.
poplar_gauntlets|Leaves folded a thousand times until they were stronger than hide.
poplar_greaves|The ground forgets you were ever there.
poplar_cloak|A canopy of green that opens with every stride.
poplar_ring|Worn by those who kept going after the path ran out.
poplar_lantern|A caught gale spins inside and never tires.
cedar_crown|It was never won in a day. That is the whole point of it.
cedar_armour|A thousand ordinary mornings, layered into one suit.
cedar_amulet|Older than the trail, and still here.
cedar_blade|Sharpened a little every dawn for four hundred years.
cedar_shield|No storm has moved it, because it is always already standing.
cedar_gauntlets|The hands of a woodward: at work before the birds.
cedar_greaves|Roots remember the way home and take you there.
cedar_cloak|Evergreen through every season you thought about quitting.
cedar_ring|One small circle, closed again each week.
cedar_lantern|It hangs at the forest gate so that no one misses the path.
ash_crown|From the ashes of a hard season, first leaves. Then a crown.
ash_armour|Still warm. It knits itself together while you rest.
ash_amulet|A coal that heals instead of burns.
ash_blade|It broke once. The seam is the strongest part.
ash_shield|Embers ride the wind around it and take the ache away.
ash_gauntlets|Grip the ember. Let the tiredness go.
ash_greaves|For the first walk back after a long rest.
ash_cloak|Falling leaves that never reach the ground.
ash_ring|Given to those wise enough to stop, and brave enough to return.
ash_lantern|Its light is the colour of a sauna stove at midnight.
spruce_crown|Seven frozen dawns shaped it. It melts for no one.
spruce_armour|Glacier-cold and perfectly still. Nothing gets in, no excuse gets out.
spruce_amulet|A single snowflake that has never missed its place.
spruce_blade|Silent, exact, and always put back where it belongs.
spruce_shield|An evergreen carved in ice that no summer has thawed.
spruce_gauntlets|Crystal knuckles for clean, unhurried reps.
spruce_greaves|Made to cross the tundra when no one is watching.
spruce_cloak|A veil of snow-laden boughs that hushes the noise around you.
spruce_ring|A vow in ice: do it well, or do it again.
spruce_lantern|The northern lights, folded small enough to carry.
birch_crown|Every branch is weighed against another, and none wins.
birch_armour|Pale bark that bends with you and never splits.
birch_amulet|It hangs perfectly level, whatever you are doing.
birch_blade|Two edges, equal in every way.
birch_shield|White bark and gold leaf: rest and effort on one face.
birch_gauntlets|One for the push. One for the pull.
birch_greaves|They find the still point in every step.
birch_cloak|Silver on one side and gold on the other, both of them true.
birch_ring|A circle with no heavy side.
birch_lantern|Day and night burn in it together without a quarrel.
willow_crown|The river gave its shape. It changes a little each morning.
willow_armour|It gives way everywhere and breaks nowhere.
willow_amulet|A drop of moving water that refuses to settle.
willow_blade|It never takes the same path twice.
willow_shield|Blows slide off it like rain off long leaves.
willow_gauntlets|New grip, new lift, new lesson.
willow_greaves|Bendwood soles for ground you have never walked.
willow_cloak|Long leaves that move before the wind decides to.
willow_ring|Worn on whichever hand is learning.
willow_lantern|A reflection of the moon, still floating.'''
lore=dict(l.split('|') for l in L.split('\n'));assert len(lore)==70 and all(k in M for k in lore)
G={k:[M[k]['name'],lore[k]] for k in lore}
open('/home/claude/root-strength-app/realm-data.js','w').write('/* Generated: where each accessory sits on each Guardian pose (percent of the picture), picture sizes and accessory names. */\nwindow.RS_RD='+json.dumps({'A':out,'SZ':SZ,'G':G},separators=(',',':'),ensure_ascii=False)+';\n')
