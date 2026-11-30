// Original quick-reference instructions with a source for the full procedure.
const park = slug => ({ label: 'Park Tool repair help', url: 'https://www.parktool.com/en-us/blog/repair-help/' + slug })
const fixit = (slug, id) => ({ label: 'iFixit illustrated guide', url: 'https://www.ifixit.com/Guide/' + slug.replaceAll(' ', '+') + '/' + id })
const resource = (label, url) => ({ label, url })

// Each guide groups time, difficulty, and card art together, then supplies
// compatibility notes, materials, and an ordered checklist for the reader.
function entry(category, data) {
  const { spec: [action, difficulty, minutes, art], ...guide } = data
  return { category, action, difficulty, minutes, art, video: null, featured: false, ...guide }
}

export const extraGuides = [
  entry('Bikes', {
    id: 'clean-bike-chain', title: 'Clean and lube a bike chain', spec: ['Repair', 1, 20, 'wheel'],
    summary: 'Quiet a dry drivetrain and keep grit out of the links.',
    intro: 'This is routine care for a conventional oil-lubed chain. A waxed chain needs its own cleaning routine.',
    safety: 'Turn the pedals by hand and keep fingers or loose cloth away from chainrings. Keep lube off braking surfaces.',
    tools: ['Rag', 'Soft brush'], parts: ['Bicycle chain lubricant', 'Chain-compatible cleaner'], partsQuery: 'bicycle chain lube drivetrain cleaner',
    steps: [
      ['Check the links', 'Look for a visibly bent link or one that stays stiff as it passes over the gears. Resolve damage before lubricating.'],
      ['Remove surface grit', 'Wipe the outside of the chain. Use a brush and chain-safe cleaner for buildup, then follow the cleaner’s rinsing and drying directions.'],
      ['Dose the rollers', 'Put one small drop on each roller. Turn the cranks slowly to distribute it, then wipe the outside dry so it collects less dirt.']
    ], source: park('the-park-tool-guide-to-bicycle-lubricants-and-compounds')
  }),
  entry('Bikes', {
    id: 'bike-pedals', title: 'Replace bike pedals', spec: ['Replace', 2, 25, 'wheel'],
    summary: 'Match the threads and remember that the left pedal turns the other way.',
    intro: 'Match the crank thread size and the pedal’s left or right marking. Check the pedal maker’s tightening specification.',
    safety: 'Stabilize the bike. If threads bind on the first turns or the crank is damaged, stop before forcing them.',
    tools: ['Correct pedal wrench or hex key', 'Torque wrench if specified'], parts: ['Matching left and right pedals', 'Thread grease if specified'], partsQuery: 'bicycle pedals match crank thread',
    steps: [
      ['Mark each side', 'Identify left and right from the riding position. The left pedal’s reverse thread loosens clockwise when viewed from outside.'],
      ['Start by hand', 'Remove the pedals, clean the threads, and apply the maker’s recommended preparation. Start both replacements by hand.'],
      ['Check your work', 'Tighten to the model instructions. Spin each pedal and check for wobble or interference before riding.']
    ], source: park('pedal-installation-and-removal')
  }),
  entry('Bikes', {
    id: 'flat-bar-grips', title: 'Replace flat-bar grips', spec: ['Replace', 2, 20, 'wheel'],
    summary: 'Replace grips that twist, split, or no longer cover the bar ends.',
    intro: 'Check whether your grips slide on or clamp on. Check space for the shifter and brake controls.',
    safety: 'A twisting grip or uncovered bar end is unsafe. Stop if the bar is dented or cracked.',
    tools: ['Correct hex key for clamp grips', 'Cleaning cloth'], parts: ['Compatible grips', 'Bar-end plugs'], partsQuery: 'bicycle flat bar grips bar end plugs matching diameter',
    steps: [
      ['Remove the old set', 'Undo end plugs and any clamps. Follow the source’s method for push-on grips. Protect the bar from gouges.'],
      ['Clean and fit', 'Remove old residue. Slide or clamp the replacement in the intended orientation without crowding the controls.'],
      ['Test each end', 'Refit the plugs and try twisting the grips firmly by hand. Let the installation dry if the manufacturer calls for it.']
    ], source: park('handlebar-grip-installation-flat-bars')
  }),
  entry('Bikes', {
    id: 'drop-bar-tape', title: 'Rewrap drop handlebars', spec: ['Replace', 3, 45, 'wheel'],
    summary: 'Wind new tape around the bends and finish it so it stays put.',
    intro: 'Photograph the way your old tape wraps around the brake hoods before peeling it off.',
    safety: 'Tape must leave the levers free to move. Ask a shop to inspect exposed damage or loose controls.',
    tools: ['Scissors', 'Cloth'], parts: ['Bar tape', 'Finishing tape', 'Bar-end plugs'], partsQuery: 'drop bicycle handlebar tape end plugs set',
    steps: [
      ['Expose the bars', 'Remove the plugs and damaged tape, then wipe residue away and inspect the bar.'],
      ['Wrap with overlap', 'Work from the end of the drop toward the stem. Keep the overlap even and use the source diagram around the brake hood.'],
      ['Finish both sides', 'Trim the end on a diagonal, fasten it with finishing tape, and seat both plugs. Check the tape cannot slide.']
    ], source: park('handlebar-tape-installation-drop-bars')
  }),
  entry('Bikes', {
    id: 'bicycle-saddle', title: 'Swap a bicycle saddle', spec: ['Replace', 2, 25, 'wheel'],
    summary: 'Copy the old saddle position, match the rails, and refit it.',
    intro: 'Check rail shape and size against your seatpost. Some oval rails require a different clamp.',
    safety: 'Use the maker’s torque for the clamp. Stop if hardware is damaged or a rail is outside its marked clamping range.',
    tools: ['Tape measure', 'Correct hex key', 'Torque wrench'], parts: ['Saddle with compatible rails'], partsQuery: 'bicycle saddle compatible rail size',
    steps: [
      ['Record the setup', 'Measure saddle height and note the angle and position of the old rails.'],
      ['Inspect the clamp', 'Support the saddle while undoing the fasteners. Compare the new rails and check the clamp hardware for damage.'],
      ['Set the position', 'Fit the rails within the marked range, restore the initial position, and tighten to specification. Test on a short, quiet ride.']
    ], source: park('how-to-remove-and-install-a-bike-saddle')
  }),
  entry('Bikes', {
    id: 'chain-wear-check', title: 'Check a bicycle chain for wear', spec: ['Repair', 1, 10, 'wheel'],
    summary: 'Measure before replacing a chain that skips or shifts poorly.',
    intro: 'The replacement limit depends on the drivetrain and the gauge. Follow both product instructions.',
    safety: 'Check with the bike stationary. Keep hands out of moving sprockets.',
    tools: ['Compatible chain wear gauge', 'Rag'], parts: [], partsQuery: 'chain wear gauge bicycle drivetrain compatibility',
    steps: [
      ['Clean a straight span', 'Wipe grime off the rollers and put the chain on a gear where one run is easy to reach.'],
      ['Read the gauge', 'Insert the gauge in the orientation shown by its maker. Don’t force the measuring end between rollers. Repeat in another spot.'],
      ['Decide on replacement', 'Compare your reading to the chain maker’s threshold. Have the cassette checked if a new chain skips under load.']
    ], source: park('when-to-replace-a-chain-on-a-bicycle')
  }),
  entry('Clothing', {
    id: 'hand-sewn-denim-patch', title: 'Hand sew a patch over torn jeans', spec: ['Patch', 2, 30, 'button'],
    summary: 'Cover the hole with fabric you already have and sew into sound denim.',
    intro: 'Use a patch with similar stretch. Make it large enough to reach beyond the worn-out fabric on every side.',
    safety: 'Keep pins in a dish and check you have removed every pin before wearing the jeans.',
    tools: ['Needle', 'Scissors', 'Pins or clips'], parts: ['Denim scrap', 'Matching thread'], partsQuery: 'denim patch fabric hand sewing thread',
    steps: [
      ['Cut a patch', 'Lay the leg flat and cut a patch larger than the weak area. Round the corners or fold raw edges under to reduce fraying.'],
      ['Pin one layer', 'Position the patch over the damage. Slide something flat into the leg so you don’t catch both sides together.'],
      ['Stitch the edges', 'Make small stitches through the patch and strong fabric. Secure the thread and flex the repaired area to check it can still move.']
    ], source: fixit('How to Hand Stitch a Patch to Clothing', 172554)
  }),
  entry('Clothing', {
    id: 'hand-sewn-pants-hem', title: 'Sew a loose pants hem by hand', spec: ['Repair', 2, 35, 'button'],
    summary: 'Use the old fold as your guide and secure the cuff with small stitches.',
    intro: 'This is for a hem that came undone. A new hem length needs measuring with the shoes you wear with the pants.',
    safety: 'Remove the pants before stitching or making any adjustments with pins.',
    tools: ['Needle', 'Pins', 'Scissors'], parts: ['Matching thread'], partsQuery: 'sewing needles matching thread trouser hem',
    steps: [
      ['Find the old crease', 'Turn the leg inside out and fold the hem on its existing crease. Pin it with the same depth all the way around.'],
      ['Catch a few threads', 'Take a stitch through the folded edge, then catch only a small amount of outer fabric so stitches are less visible.'],
      ['Finish the loop', 'Keep the thread relaxed enough that the hem doesn’t pucker. Knot it securely and compare both cuffs.']
    ], source: fixit('How to Hem Pants by Hand-Sewing', 50327)
  }),
  entry('Clothing', {
    id: 'hoodie-drawstring', title: 'Rethread a hoodie drawstring', spec: ['Replace', 1, 15, 'zipper'],
    summary: 'Send a safety pin through the hood channel to bring the cord back.',
    intro: 'An intact cord can be reused. Replace one that has frayed ends or is too short.',
    safety: 'Close the safety pin before feeding it through. Follow garment guidance for children’s clothing.',
    tools: ['Safety pin or bodkin'], parts: ['Matching drawstring if needed'], partsQuery: 'hoodie replacement drawstring cord bodkin',
    steps: [
      ['Pin one end', 'Fasten the pin through the end of the cord. Secure the other end outside the garment so you can’t pull it through.'],
      ['Feed the channel', 'Push a short section of fabric over the pin, grasp its point through the fabric, then pull the bunched fabric behind it.'],
      ['Balance the ends', 'Free the pin at the opening. Pull the ends even and finish them the way the original cord was finished.']
    ], source: fixit('How to Restring a Hoodie', 142054)
  }),
  entry('Clothing', {
    id: 'darn-knit-hole', title: 'Darn a hole in a knitted sock', spec: ['Patch', 3, 35, 'button'],
    summary: 'Weave new thread across a small hole without making a hard lump.',
    intro: 'The same method applies to a small, stable hole in other knitwear. Match thread weight and stretch as closely as possible.',
    safety: 'Use a blunt darning needle, and support the fabric on a smooth surface.',
    tools: ['Darning needle', 'Darning egg or smooth support', 'Scissors'], parts: ['Darning yarn'], partsQuery: 'darning needle egg wool sock yarn',
    steps: [
      ['Support the fabric', 'Put the support inside the sock and spread the hole without pulling it wider.'],
      ['Bridge the hole', 'Anchor in solid knit and lay parallel threads across the opening. Run each pass into sound fabric outside the worn area.'],
      ['Weave across', 'Alternate over and under the parallel threads. Keep the patch flat and secure the ends without leaving a lump against the foot.']
    ], source: fixit('How to Darn a Hole in a Knitted Garment', 27415)
  }),
  entry('Clothing', {
    id: 'backstitch-ripped-seam', title: 'Backstitch a ripped seam', spec: ['Repair', 2, 25, 'zipper'],
    summary: 'Close a split seam along its original line without replacing the garment.',
    intro: 'If the fabric itself is torn, use a patch. This fix is for stitches that pulled apart between intact pieces of fabric.',
    safety: 'Work on the garment off your body and remove every pin when you finish.',
    tools: ['Sewing needle', 'Pins or clips', 'Scissors'], parts: ['Matching sewing thread'], partsQuery: 'hand sewing needle polyester thread',
    steps: [
      ['Line up the edges', 'Turn the garment inside out and bring the fabric together along the old seam. Pin the seam allowance in place.'],
      ['Overlap sound stitches', 'Start slightly before the gap. Make a forward stitch, bring the needle out ahead, then put it back through the end of the last stitch.'],
      ['Test for gaps', 'Continue past the split, secure the thread, and turn the garment right side out. Pull gently at the seam to see whether it stays closed.']
    ], source: fixit('How to Sew a Seam That Has Ripped with a Backstitch', 171304)
  }),
  entry('Clothing', {
    id: 'zipper-pull-tab', title: 'Replace a missing zipper pull tab', spec: ['Replace', 1, 10, 'zipper'],
    summary: 'Add a new handle to a slider that still works.',
    intro: 'This restores the pull tab only. Cracked sliders, missing teeth, and separating zips need a different fix.',
    safety: 'Avoid prying open a cast slider loop. Check that the replacement has no sharp edge.',
    tools: ['Small pliers for a split ring if needed'], parts: ['Clip-on zipper pull or short cord loop'], partsQuery: 'clip on replacement zipper pull tab',
    steps: [
      ['Inspect the slider', 'See whether the small loop that held the original pull is still intact. Move the slider by hand to check the zipper closes.'],
      ['Attach the new pull', 'Clip a compatible tab through the loop. If the opening is small, use a short cord loop that won’t catch on the fabric.'],
      ['Cycle the zipper', 'Move the slider through the full travel. If the teeth separate behind it, diagnose the slider instead.']
    ], source: resource('iFixit zipper troubleshooting', 'https://www.ifixit.com/News/7531/zipper-problems')
  })
]

export const workshopGuides = [
  entry('Home', {
    id: 'loose-cabinet-knob', title: 'Tighten a loose cabinet knob', spec: ['Repair', 1, 10, 'faucet'],
    summary: 'Stop the knob from spinning before its screw damages the door.',
    intro: 'A loose screw is different from a stripped threaded insert. If the screw spins without tightening, inspect the knob or replace it.',
    safety: 'Check screw length before fitting a replacement so it cannot protrude or bottom out.',
    tools: ['Matching screwdriver', 'Ruler'], parts: ['Compatible knob screw if missing'], partsQuery: 'cabinet knob machine screw matching thread length',
    steps: [
      ['Hold the knob still', 'Open the door and grip the knob while you try tightening the screw from behind.'],
      ['Inspect if it still spins', 'Remove the screw and check the threads, washer, and depth. Match the hardware if something is damaged.'],
      ['Check the fit', 'Tighten by hand, then pull the knob from different angles. Check the door surface for distortion.']
    ], source: fixit('How to Fix a Loose Cabinet Knob', 120169)
  }),
  entry('Home', {
    id: 'cabinet-door-hinge', title: 'Replace a broken cabinet hinge', spec: ['Replace', 2, 25, 'faucet'],
    summary: 'Match the hinge and reuse its mounting holes when they’re sound.',
    intro: 'Compare the opening angle, cup size, and door overlay. Take the old hinge or its model number when sourcing a replacement.',
    safety: 'Support the door before releasing the screws. Ask for help holding a large or heavy door.',
    tools: ['Screwdriver', 'Tape measure'], parts: ['Matching hinge and mounting screws'], partsQuery: 'cabinet door hinge match overlay cup diameter mounting plate',
    steps: [
      ['Record the layout', 'Photograph the hardware. Measure the hinge and note how the closed door overlaps the cabinet.'],
      ['Support and remove', 'Take the weight of the door off the hinge. Remove the screws and check that their holes still hold firm.'],
      ['Fit and align', 'Mount the compatible hinge, close the door slowly, and adjust the gap using the hinge’s instructions.']
    ], source: fixit('Cabinet Door Hinge Replacement', 138811)
  }),
  entry('Home', {
    id: 'drawer-guide-track', title: 'Replace a dresser drawer guide', spec: ['Replace', 3, 40, 'wall'],
    summary: 'Fix a drawer that tilts, jams, or pulls out of its track.',
    intro: 'Identify whether the broken piece is a center guide or a side slide. Match the track shape and mounting position.',
    safety: 'Empty the drawer first and keep the dresser anchored. Don’t force a drawer past its stops.',
    tools: ['Screwdriver', 'Tape measure', 'Pencil'], parts: ['Matching drawer guide or slide set'], partsQuery: 'dresser drawer guide track replacement match dimensions',
    steps: [
      ['Remove the empty drawer', 'Use the stop release or lift method for your hardware. Photograph both sides of the track.'],
      ['Measure and replace', 'Compare length, profile, and fastener positions. Use the new guide’s instructions to set it in line with the original.'],
      ['Test before reloading', 'Move the empty drawer through its full travel. Check that the stops work and the drawer stays level.']
    ], source: fixit('Dresser Drawer Guide Tracks Replacement', 128599)
  }),
  entry('Home', {
    id: 'fill-wood-chip', title: 'Fill a small chip in wood furniture', spec: ['Patch', 2, 35, 'wall'],
    summary: 'Level a shallow chip without stripping the surrounding finish.',
    intro: 'Use this for small cosmetic damage in sound wood. Flaking veneer or a loose load-bearing joint needs a different repair.',
    safety: 'Follow the filler’s ventilation and curing directions. Avoid sanding unknown old painted finishes.',
    tools: ['Cloth', 'Flexible putty knife', 'Fine abrasive if allowed'], parts: ['Compatible wood filler', 'Touch-up finish if needed'], partsQuery: 'stainable wood filler small furniture chip',
    steps: [
      ['Clean and test', 'Remove dust and loose splinters. Test your filler and finish on a hidden area or sample.'],
      ['Fill the chip', 'Press in a small amount and level it with the surface. Let it cure as directed.'],
      ['Blend the patch', 'Smooth only as needed and apply a matching touch-up if compatible. Check the finish in daylight.']
    ], source: resource('iFixit furniture repair', 'https://www.ifixit.com/Device/Furniture')
  }),
  entry('Home', {
    id: 'door-weatherstrip', title: 'Replace a worn door seal', spec: ['Replace', 2, 35, 'wall'],
    summary: 'Close a draft using the right profile and thickness of weatherstrip.',
    intro: 'Check whether your door uses an adhesive seal or a push-in profile. A loose hinge or misaligned latch can also create a gap.',
    safety: 'Confirm that the door still opens, closes, and latches easily after installing the new seal.',
    tools: ['Tape measure', 'Scissors or the specified cutter', 'Cloth'], parts: ['Matching weatherstrip'], partsQuery: 'exterior door replacement weather strip kerf profile',
    steps: [
      ['Find the draft', 'Check the top and sides with the door closed. Note the existing seal profile and measure the gap.'],
      ['Prepare the frame', 'Remove worn material and clean the seating surface. Measure each run separately and cut the strips to fit.'],
      ['Install and check', 'Seat the strips without stretching them. Close the door and check for even compression and reliable latching.']
    ], source: resource('The Home Depot door weatherproofing guide', 'https://www.homedepot.com/c/ah/how-to-weatherproof-your-front-door/9ba683603be9fa5395fab903ac55975')
  }),
  entry('Home', {
    id: 'clean-faucet-aerator', title: 'Clean a faucet aerator', spec: ['Repair', 1, 20, 'faucet'],
    summary: 'Fix an uneven stream by clearing mineral buildup from the outlet screen.',
    intro: 'Look up the faucet model before removing the aerator. A recessed insert may require a key.',
    safety: 'Cover the drain before removing small parts. Stop if the aerator won’t release with the manufacturer’s tool.',
    tools: ['Cloth', 'Soft brush', 'Aerator key if required'], parts: ['Replacement washer or aerator if worn'], partsQuery: 'faucet aerator exact model recessed key washer',
    steps: [
      ['Remove the insert', 'Close the faucet, cover the drain, and use the method for your aerator. Note the order of the washers and screens.'],
      ['Clean the screen', 'Rinse away grit and brush it lightly. Follow model instructions for removing mineral deposits without damaging the finish.'],
      ['Refit and test', 'Reassemble in the original order and run water gently. Check for a smooth stream and leaks at the outlet.']
    ], source: resource('Moen aerator maintenance', 'https://solutions.moen.com/Article_Library/Faucet_Aerator_Cleaning')
  }),
  entry('Electronics', {
    id: 'clean-computer-keyboard', title: 'Clean crumbs from a computer keyboard', spec: ['Repair', 1, 20, 'laptop'],
    summary: 'Clear debris from around the keys with minimal moisture.',
    intro: 'Start with surface cleaning. Only remove caps if your exact keyboard has removable keycaps and the maker describes how.',
    safety: 'Unplug the keyboard or remove its batteries. Apply approved cleaner to a cloth. Keep liquid out of the switches.',
    tools: ['Microfiber cloth', 'Soft brush'], parts: [], partsQuery: 'keyboard cleaning soft brush microfiber',
    steps: [
      ['Switch off', 'Disconnect power and gently tip the keyboard to let loose debris fall onto the table.'],
      ['Brush and wipe', 'Sweep around the keys and wipe the exposed surfaces. Use only a cleaner your maker approves, applied sparingly to the cloth.'],
      ['Dry and test', 'Let the keyboard dry completely before reconnecting it. Test the keys that were sticking.']
    ], source: resource('Logitech keyboard cleaning guide', 'https://www.logitech.com/en-au/discover/a/how-to-clean-keyboard')
  }),
  entry('Electronics', {
    id: 'replace-keyboard-keycap', title: 'Replace a removable keyboard keycap', spec: ['Replace', 2, 15, 'laptop'],
    summary: 'Match a broken cap to the switch, layout, and key position.',
    intro: 'This covers removable desktop keycaps. Laptop scissor clips and some low-profile mechanisms need a different method.',
    safety: 'Disconnect the keyboard. Stop if the cap resists or if you’re unfamiliar with the stabilizers under larger keys.',
    tools: ['Keycap puller'], parts: ['Compatible keycap'], partsQuery: 'replacement mechanical keyboard keycap match stem layout',
    steps: [
      ['Match the cap', 'Check the keyboard model, switch stem, and row profile. Photograph nearby keys before you start.'],
      ['Pull evenly', 'Center the puller and lift straight up. For a stabilized key, follow the exact keyboard instructions.'],
      ['Seat and test', 'Align the new cap without forcing it, press it in place, and confirm that it returns freely after each press.']
    ], source: resource('Logitech keycap replacement guide', 'https://www.logitech.com/en-gb/discover/a/keycap-replacement-guide')
  }),
  entry('Electronics', {
    id: 'sony-xm4-ear-pads', title: 'Replace Sony WH-1000XM4 ear pads', spec: ['Replace', 2, 25, 'phone'],
    summary: 'Restore the cushion seal with pads made for the WH-1000XM4.',
    intro: 'Compare the model printed on the headset and match the clips, shape, and cushion thickness. These steps are for the XM4 only.',
    safety: 'Power off the headset and keep sharp tools away from the driver and internal wiring.',
    tools: ['Plastic opening tool'], parts: ['WH-1000XM4 ear pad pair'], partsQuery: 'Sony WH-1000XM4 ear pads matched clip frame',
    steps: [
      ['Compare the parts', 'Identify the left and right pads and note where the old pads clip onto the cups.'],
      ['Release the old pads', 'With a plastic tool, follow the source’s clip locations. Work a little at a time without levering against the driver.'],
      ['Press the new pads in', 'Align the clips, press around the perimeter, and inspect for gaps. Test the fit and sound at low volume.']
    ], source: fixit('Sony WH-1000XM4 Ear Pads Replacement', 143667)
  }),
  entry('Electronics', {
    id: 'bose-qc35-cushions', title: 'Replace Bose QuietComfort 35 cushions', spec: ['Replace', 2, 25, 'phone'],
    summary: 'Fit fresh cushions and check the fabric liners inside the cups.',
    intro: 'Match the cushion and scrim to the exact headset version before ordering.',
    safety: 'Turn the headset off. Do not touch the driver or push tools into the cup.',
    tools: ['Plastic opening tool if needed'], parts: ['QC35 cushion set', 'Matching scrims if needed'], partsQuery: 'Bose QuietComfort 35 cushion scrim kit',
    steps: [
      ['Note the orientation', 'Identify each ear cup and photograph the original scrim and cushion before removal.'],
      ['Unclip the cushion', 'Work around its perimeter following the source guide. Replace the scrim only as described for the model.'],
      ['Lock the edge in', 'Fit the clips all around. Run a finger along the edge to confirm it’s flush and check the seal when worn.']
    ], source: fixit('Bose QuietComfort 35 Earpad Cushion and Scrim Mat Replacement', 157806)
  }),
  entry('Electronics', {
    id: 'logitech-mx-master-feet', title: 'Replace Logitech MX Master mouse feet', spec: ['Replace', 2, 20, 'laptop'],
    summary: 'Restore a smooth glide by replacing worn adhesive skates.',
    intro: 'This guide refers to the original MX Master. Later generations use different shapes.',
    safety: 'Power off the mouse. Use a plastic tool so the housing isn’t gouged.',
    tools: ['Plastic pick', 'Lint-free cloth'], parts: ['Exact-model adhesive skates'], partsQuery: 'original Logitech MX Master replacement mouse feet skates',
    steps: [
      ['Match the pattern', 'Compare the new skates to the recesses in the underside before peeling anything.'],
      ['Remove the old feet', 'Lift the old feet following the source instructions and clear adhesive residue without wetting the sensor.'],
      ['Apply and test', 'Peel any protective layer as directed, press the feet into clean recesses, then test the glide on a flat pad.']
    ], source: fixit('Logitech MX Master Mouse Feet Replacement', 160061)
  }),
  entry('Electronics', {
    id: 'sony-remote-batteries', title: 'Replace batteries in a Sony TV remote', spec: ['Replace', 1, 5, 'phone'],
    summary: 'Check the battery size and polarity before replacing a remote.',
    intro: 'Sony remotes have different cover designs. Check the model illustrations in the source if the cover doesn’t slide easily.',
    safety: 'Do not mix old and new batteries. If there is leakage or a damaged spring, follow the manufacturer’s handling instructions.',
    tools: [], parts: ['Matching pair of fresh batteries'], partsQuery: 'Sony remote batteries correct size manual',
    steps: [
      ['Find the release', 'Turn the remote over and locate the cover seam or latch. Push in the direction shown for your model.'],
      ['Match polarity', 'Remove both old batteries and use the size printed in the compartment. Line up the positive and negative ends with the markings.'],
      ['Test the remote', 'Refit the cover and test power and volume from the usual seating position. Dispose of old batteries according to local rules.']
    ], source: resource('Sony remote battery instructions', 'https://www.sony.com/electronics/support/televisions-projectors/kv-1916/articles/00282309')
  })
]

