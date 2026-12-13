# Locked Projects

Locked on 2026-10-28. A locked page is read-only: copy, layout, motion and
imagery change only when the user explicitly reopens it.

| Page | Route | Status |
| --- | --- | --- |
| Homepage | `/` | Locked |
| BMW — Brand Strategy | `/explorations/bmw-art-fair` | Locked |
| International Airports — Experience Strategy | `/explorations/airports` | Locked |
| HUM.AI.N — Tata Motors, Narrative Strategy | `/explorations/hum-ai-n` | Locked (see `docs/hum-ai-n-freeze-log.md`) |
| MCAPS Start FY27 — Microsoft, Participation Design | `/explorations/mcaps-start` | Locked |

## Open item

- **Tata chatbot:** requested, not built. Adding it reopens the Tata page for
  that one addition only. Everything else on the Tata page stays locked.

## Open item: homepage Concepts restructure

- Homepage Concepts section reopened 2026-11-30 to restructure each concept into concept, structure, narrative, highlights and a mood board. Narrative and highlights are draft copy. Mood board images and highlight visuals come from the PPT decks. Relock when that is approved.

## Relocked

- Homepage design locked 2026-12-14: layout, motion, the orb and drum, the selected work gallery (its landing, centred-card click and side-card bring-forward), and the concepts handoff. Recent changes in this round: concept end prompt routes to `/#selected-work`; in-page `#selected-work` links land on the cards; gallery clicks open only the clicked card; the orb's disc fade was reverted. Reopen only when the user asks.

- Homepage selected work: reopened for the MCAPS Start FY27 card (`/explorations/mcaps-start`, concept render from the proposal deck), the creative-director label, and the circular gallery. Relocked. More projects to be added later, so reopen when those are ready.
- Homepage selected work: reopened to add the Collins Aerospace card (`/explorations/collins-aerospace`, built from the event deck). Relocked.
- Homepage Concepts section (after selected work, `components/sections/ConceptHandoff.tsx`, `lib/collections/concepts.ts`), with the drum-to-concepts shared-card transition. Reopened 2026-11-30 and relocked on the user's instruction once the Concepts copy was approved. Concept photos are still to come; reopen when they are ready.
