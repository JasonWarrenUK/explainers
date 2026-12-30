# Same Spot, Different World

Rebuilt from a single-file Claude artifact of the same name (December 2026).

- `scenes/`: the pictures. SVG built from a few shapes, one function per
  place, taking a stage number. All 87 were compared with the original's
  markup and matched. Since then, some of the people drawn in Boston from 1740
  on are Black, as the text says some were; the original drew everybody white.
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

## Writing about slavery and Indigenous people

- `slave` names a law or the trade (the slave code, the slave trade), never a
  person. `same-spot.test.ts` checks the ones a pattern can catch.
- People have enslavers, never owners, including where the law is being
  described. "Owner" is for houses, land and goods.
- No stock-keeping words for people: not "replaced", "arrivals" or "natural
  increase". Say who bought, sold or killed whom.
- Land was somebody's. Nobody "disappears"; say what happened to them, and say
  they are still here where they are.
