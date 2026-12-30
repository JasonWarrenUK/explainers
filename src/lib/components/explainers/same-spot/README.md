# Same Spot, Different World

Rebuilt from a single-file Claude artifact of the same name (December 2026).

- `scenes/`: the pictures, redrawn for this site. One function per place, taking
  a stage number and returning a `Picture`: a list of named parts in layers.
  `primitives.ts`, `nature.ts`, `buildings.ts` and `figures.ts` are the drawing
  kit. `components/Materials.svelte` holds the brick, thatch, light and smoke.
- `components/Landscape.svelte`: keeps a place on the page while the date
  changes. A part with the same id at two dates is the same thing, so keep ids
  steady; one with a `ground` rises out of it and sinks back into it.
- `data/`: the words, marks and figures for each stop.
- `timeline.ts`, `hash-state.ts`, `gloss.ts`, `search.ts`: logic with no DOM.
  Addresses (`#boston-1775`) match the original's.
- `components/BigQuestions.svelte`: the essays and every source.

Changed in the rebuild:

- The page scrolls. The original was a fixed-height app with its own scrolling
  panel, which cannot sit between the site's nav and its footer.
- The Big Questions were in a dialog. They are a section of the page, and the
  title page asks the first of them.
- The note that the families are invented, and the warning about slavery and
  violence, moved from a help panel to the title page.
- The title page no longer cycles by itself, and the 1 to 5 shortcuts are gone
  (WCAG 2.2.2 and 2.1.4).
- Corrections to the text: four harvests under James II, the 1816 cooling put
  down to an eruption rather than its ash, the Barbados smallpox ship leaving in
  "the spring of 1721", Long Wharf a third of a mile long, and Manchester's 1758
  count given without "about".

## The pictures

- Every picture is nine in the morning on 1 August, with the same sky, sun and
  wind. A reader comparing two dates should only see what the years did.
- No seasonal weather or colours: no rain, snow, dusk or autumn leaves. Dated
  events from other months (the fires of November 1830, the Barbados hurricane
  of October 1780) are drawn as what they did to the place. Coal smoke counts as
  something people did, so Manchester's sky is allowed to go hazy.
- Lower down is nearer. Every part of a picture says where it meets the ground
  (`depth` in `scenes/picture.ts`) and is painted in that order, whatever order
  it is written in. A crowd, a wood or anything else that things can stand in the
  middle of goes in with `scatter`, which splits it by distance.
- Anything standing on the ground has a shadow from `cast`, given its footprint, so
  the shadow starts along the foot of the front and of the shaded side. Things that
  touch share one `cast`. A tower on the front of a church stands forward of it, or
  its side wall hangs in the air.
- Nothing on a slope is placed by eye. In the village, `along`, `slope` and `contour`
  give the height of the land at any `x`, field boundaries are `Edge`s that the
  strips, hedges and lanes share, and the turnpike's `verge` places its gate. On
  Barbados, `onRoad` puts walkers on the road.
- Check the feet of anything added or moved: on dry land in Boston (the water starts
  at about 184), above 193 on Manchester's quay, and in the grass there, never in the
  corn or a hedge. A roofless building has nothing for a chimney to stand on, so the
  chimney goes down to the ground.
- Cottages get bigger as they get nearer: about 0.84 at
  the back of the green, 1 at the toll gate and 1.5 at the front.
- The people drawn match who the text says was there. From 1740 about one in
  ten of the people drawn in Boston is Black; the original drew everybody white.
- The numbers can be hidden, from date to date and place to place, so the picture
  can be watched on its own. Choosing something in the words still shows its number
  while it is zoomed in on.

## Writing about slavery and Indigenous people

- `slave` names a law or the trade (the slave code, the slave trade), never a
  person. `same-spot.test.ts` checks the ones a pattern can catch.
- People have enslavers, never owners, including where the law is being
  described. "Owner" is for houses, land and goods.
- No stock-keeping words for people: not "replaced", "arrivals" or "natural
  increase". Say who bought, sold or killed whom.
- Land was somebody's. Nobody "disappears"; say what happened to them, and say
  they are still here where they are.
