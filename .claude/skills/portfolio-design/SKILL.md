---
name: portfolio-design
description: Design system and interaction rules for Ipshita's portfolio, as built on the blue-pill page and the AI section: palette, type, cards, HUD panels, scroll-linked transitions, labels, and the checks run before anything ships. Use when designing, restyling or adding a card, section, transition or page to this portfolio.
---

# Portfolio design

Governing copy rules are in `copy-stress-test` and `portfolio-copy`. This skill covers how things look and move, across the whole site.

## Site-wide

- Fonts: Fraunces (display, serif, italic available) and Inter (body), loaded in `app/layout.tsx` as `--font-display` and `--font-body`. Mono labels are used in HUD and kicker lines.
- Theme tokens are in `app/globals.css` as RGB triplets: `--bg`, `--fg`, `--fg-muted`, `--line`, `--accent`. The default is dark (`bg 0 0 0`). `prefers-color-scheme: light` and an explicit `data-theme` override them. Use these tokens for shared components (nav, footer, text). Do not hard-code page colours in shared components.
- Layout: `Nav` is fixed, `main` wraps each page in `PageTransition`, `Footer` is shared. Width uses `max-w-container` and `px-gutter`.
- Motion: framer-motion `Reveal` pattern: start at `opacity 0, y 40`, reveal with `whileInView` once, `amount 0.3`, duration 1s, ease `[0.22, 1, 0.36, 1]`. Nav colour changes use `ease-cinematic`.
- Reduced motion: respect `prefers-reduced-motion` on every animation. `globals.css` only sets scroll behaviour to auto under that query, so each component handles its own motion: framer-motion components use `useReducedMotion()` (as `Area` and the agent diagram do), and Tailwind animations use `motion-safe:`.
- Home: the orb (`OrbPrompt`, `NeuronOrb`) asks the reader to choose. Red pill is the experiential work; blue pill is the beyond-experiential page.
- Pills: red `#8E2B40` / `#6B1E2E`, cream text `#F3EDE0`, dark glass `#141414`. The blue pill page is the AI-led page in this skill.
- Case studies live in `app/explorations/*` with copy in `lib/collections/*`. Each case takes its own palette and visual language from the brand and the work's inspiration. Do not force the blue pill palette onto a red-pill case.
- Brands and collections: the `Brands` strip and the `Notebook`/`Transformation`/`Realisation` components are reusable; keep their structure when restyling.
- Concept pages: `app/concepts/[slug]` use their own type and colours; check them before reusing a token.

## Case studies (explorations)

Each case takes its own look from its brand and the work. Check the case's `lib/collections` file and its page before restyling it.

Components each page uses (from its imports and grids):
- **pritam-pedro:** Reveal, BackPrompt, Enlargeable. Image grids at `aspect-[4/5]`, `md:grid-cols-2` and `md:grid-cols-3`.
- **mcaps-start:** Container, Display, Kicker, Reveal, BackPrompt, McapsDiagrams (TimelineDiagram, SyncDiagram), McapsMechanics. Hero `h-[60vh]`.
- **tata-one-world:** Container, Reveal, BackPrompt, CollectionHero. Two-column grids at `md:grid-cols-2`, content up to `max-w-5xl`.
- **hum-ai-n:** EpisodePlayer, BriefSection, Container, Notebook, PlatformMarks (CHANNELS), Realisation, Transformation. Five-column grid at `md:grid-cols-5`.
- **airports:** Container, Kicker, Display, Reveal, BackPrompt. Burgundy `bg-[#8E2B40]`, `min-h-screen`, hero `h-[55vh]`.
- **bmw-art-fair:** CollectionHero, ImagePlaceholder, RevealImage, CycleImages, BackPrompt. Dark overlay `bg-black/80`.
- **collins-aerospace:** CollinsHero, CollinsScrollStory, CollinsGallery, CollinsRouteMap, CollinsProgress, CollinsSupplierPath, plus Container, Display, Kicker, Reveal, BackPrompt. Three-column grid `grid-cols-3`, scroll stage `h-[680px]`.
- **tata-aig-canada:** Container, Display, Kicker, Reveal, BackPrompt. Navy `bg-[#03263D]`, `min-h-[100svh]` opener, `md:grid-cols-2` and `md:grid-cols-6` layouts.

- **Shared kit:** `CollectionHero` (kicker, discipline, title, hero image), `Display` (`text-display` or `text-display-sm`), `Kicker`, `Reveal`, `RevealImage`, `ImagePlaceholder`, `Notebook`, `Transformation`, `Realisation`, `Judgment`, `BriefSection`, `Spread`, `KenBurns`, `ZoomPicture`, `EpisodePlayer`. Reuse these before writing new components.
- **Layout:** `Container` (`max-w-container`, `px-gutter`). Heroes are full-bleed from `md` up and inset on phones (`inset` prop).
- **Airports:** burgundy `#8E2B40` accent on cream `#F3EDE0`; sans caps labels, serif titles.
- **BMW Art Fair:** burgundy and cream, serif and sans.
- **Collins Aerospace:** red `#E0334F` accent, mono labels, a route-map and scroll story (`CollinsHero`, `CollinsScrollStory`, `CollinsRouteMap`, `CollinsProgress`). Use the route as the story's spine.
- **Hum.AI.n (Tata Motors):** serif titles, caps labels, narrative-strategy structure (brief, first instinct, research, insights, test). Insights carry a source line under each claim.
- **MCAPS Start:** serif and sans, diagram components (`McapsDiagrams`, `McapsMechanics`, `PlatformMarks`).
- **Pritam & Pedro:** sans-led, episode player (`EpisodePlayer`), light ink `#ECE7DC` on dark.
- **Tata AIG Canada:** navy `#03263D`, gold `#C9A46A`, pale cyan `#A8DCE0`, ice `#F3FBFC`, mono and sans caps at 12px tracking `0.14em`. Gold borders, cyan body text.
- **Tata One World:** sans and serif, wide tracking labels (`0.2em`).

## Concept pages (`app/concepts/[slug]`)

Concepts are concept-only work: none were executed. Copy is draft until the author approves it, and the homepage panels show the client logo, coloured by `tone.accent`.

- Each concept has a `tone` (bg, fg, accent) for its panel and a `brand` for the homepage panel only. The concept page keeps `tone`.
- Concept notes can set a `style`, which switches the page's look:
  - **scrapbook** (Amazon Prime Video India): notebook paper `#F4C6D6` with pink and blue rules, taped cards, polaroids, sticky notes. Used only for this style.
  - **cocacola** (Coca-Cola, two concepts): red `#E8001C` on warm cream `#F5F2EE`.
  - **hsbc** (HSBC): red `#DB0011` on off-white `#F7F5F2`.
  - **hilti** (Hilti): red `#CC0000`, white type.
- Concepts without a `style` use their `tone` colours (Tea Board India: deep green `#2F4A2E` with gold `#D8B765`; Hibiki: slate `#1E2A36` with gold `#C9A46A`).
- Mood boards come from the PPT decks, in `/public`. Empty until supplied; do not invent images.

## Motion and shared tokens (site-wide)

- Easing: `cinematic` is `cubic-bezier(0.22, 1, 0.36, 1)`, defined in `tailwind.config`.
- Headline sizes come from `Display` (`text-display`, `text-display-sm`).

## Home page sections (detail)

- **Hero sequence (`SequenceHome`):** a full-screen wine `#6B1E2E` section with a cream `#F3EDE0` text panel that sits at `top-[42vh]` on phones and `top-[58vh]` from `sm`. The name is a bold sans, `clamp(3.5rem, min(11vw, 17vh), 11rem)`, tight leading and tracking. A silhouette photo (`/images/personal/silhouette-hd.jpg`) sits behind it and is scroll-linked. The sticky stage is `h-screen` inside a `h-[200vh]` wrapper, so the reader scrolls through the sequence before the page moves on.
- **Scroll rings (`ScrollRings`):** the orb drum runs for 460vh, then a two-round card glide, then a 100vh handoff where the card lands on the first concept. Each further concept advances by 1vh of scroll. Cards are cream `#F3EDE0` frames with a wine `#6B1E2E` inner panel, 70vh tall (capped so the top clears the fixed 96px header), at a 0.565 width-to-height ratio. Cards lift on hover (`-translate-y-1`) and carry a red `rgba(224,51,79,0.45)` glow. Labels are small uppercase sans with `tracking-[0.12em]`.
- **Orb (`NeuronOrb`, `OrbPrompt`):** the orb asks the reader to choose. Keep the three stages (first line, "The choice is yours.", then the pills) on one grid cell so the box keeps the pill size throughout.
- **Home hero (`HomeStory`):** the `#home-hero` block is hidden when a reader comes back from a case with `#selected-work` and `?case=`, so they land on the work cards rather than the orb. Keep that behaviour when restyling the hero.

## Thin case studies (detail)

- **Pritam & Pedro:** body is sans light at `text-xl md:text-2xl` with `text-justify hyphens-auto`. Emphasis lines are serif light at `text-3xl md:text-4xl`. Labels are sans caps at `tracking-[0.16em]`. Cards are `aspect-video` by default and `aspect-[4/5]` for portrait stills. The hero is `aspect-[4/3]`, going to `aspect-[16/9]` from `sm`, in a `max-w-4xl` rounded frame. The main call to action is a full-width filled button (`bg-fg`) that jumps to episode one. Episode blocks use a serif `h3` at `text-3xl font-light`.
- **MCAPS Start:** body is sans light at `text-lg md:text-xl`. Headings are serif light at `text-2xl md:text-3xl`. Section labels have a short amber rule (`before:bg-amber-200/70`) in sans caps at `tracking-[0.14em]`. Section numbers are large outlined serif numerals (`text-transparent` with a faint text stroke). The hero is `h-[280px]` on phones and `h-[60vh]` (min 360px) from `sm`. Diagrams (`TimelineDiagram`, `SyncDiagram`) sit on a two-column layout from `md`: a narrow label column and a wider content column.
- **Tata One World:** body is sans light at `text-lg md:text-xl`, with `text-justify`. Headings are serif light at `text-2xl md:text-3xl`. Labels are sans medium caps at `tracking-[0.22em]`. The opening statement is serif at `clamp(2.5rem, 6vw, 5.5rem)`, light and tight. Stats use `dl` with serif `text-4xl` values in a two-column grid. Scene images are `aspect-[4/3]` rounded at 20px, offset in alternating columns from `md`. The closing headline is serif extra-light at `clamp(3rem, 6vw, 5.5rem)` with `tracking-[-0.03em]`. Its gallery is `xl:grid-cols-3`.

## Shared chrome (nav, footer, contact, social image)

- **Nav (`Nav`):** fixed to the top, `z-50`, colour transitions with `ease-cinematic`. Logo is serif `text-lg`, hover fades to 70%. Links are sans caps at `12px`, `tracking-[0.1em]`, rising to `13px` with `tracking-[0.14em]` from `sm`. Idle links are `text-fg/70`; hover is full `text-fg`. Tap targets get `py-3 -my-3` so they stay comfortable without changing the layout.
- **Footer (`Footer`):** top border in `border-line`, `max-w-container`. A sans caps credit line in `text-muted`, links at 13px in `text-fg/70`, and a copyright with the current year. Stacks on phones, sits in a row from `sm`.
- **Contact (`app/contact`):** starts at `pt-32 sm:pt-40`, narrow `max-w-2xl`. Body is sans light `text-lg md:text-xl` at `text-fg/80`. The email is a serif `text-2xl md:text-3xl` link with an underline (`decoration-line`, offset 8), hovering to the accent colour.
- **Explorations index (`app/explorations/page.tsx`):** lists the case studies. Keep the same card and label treatment as the home rings.
- **Social image (`opengraph-image.tsx`):** 1200 by 630, black `#000000` ground, cream `#F5F4F0` text. Name at 64px, weight 300, with a 28px muted `#8C8C86` line below. A short `#B34A22` rule (64 by 3) closes it. Keep this in step with the site's type and accent.

## Case studies: layouts and motion (detail)

- **Hum.AI.n (Tata Motors, Season One):** all serif body at `text-lg md:text-xl`, `text-justify`, in `text-fg/75`. Kickers are caps (`text-kicker`). The brief has a serif statement at `clamp(1.75rem, 5.5vw, 3.25rem)` light. Episodes sit in a five-column grid from `md` (two columns on phones), each a thin-bordered `aspect-video` tile with an `E01`-style caps number. Insights carry a caps source line under each claim. Closing lines are centred serif.
- **BMW Art Fair:** body sans light `text-lg md:text-xl`, emphasis serif `text-2xl md:text-3xl`. The brief card has an animated conic-gradient border (`var(--brief-angle)`) in cream `#F3EDE0` through burgundy `#8E2B40`. Images use `ImagePlaceholder` and `CycleImages` with `aspect` set to `square`, `video` or `wide`. The opener sits over a full-bleed image with a `bg-black/80` overlay.
- **Collins Aerospace:** a sticky scroll story (`h-screen`, two columns: `1.3fr` images beside `1fr` text). Step numbers are large serif light `text-7xl` at 40% opacity, with the step label in serif `text-4xl`. The route map is a `h-[320px]` SVG with a red `#E0334F` route, mono caps labels at `11px` with `tracking-[0.12em]`, and a two-column entrance picker with a red-bordered active state. A thin red progress bar (`h-[2px]`) fixed to the bottom tracks the scroll. The hero is `h-[360px]` on phones and `h-[60vh]` (min 360px) from `sm`, on black, with a red route line. Mono and sans are the voice here, not serif.
- **Tata AIG Canada:** navy `#03263D` and deep navy `#041E33` ground, gold `#C9A46A`, pale cyan `#A8DCE0` and ice `#F3FBFC`. The opener is `min-h-[100svh]`, with an extra-bold uppercase sans title at `clamp(3rem, 9.5vw, 9rem)`, leading `0.9`. Labels are pill chips (`rounded-full`, cyan border, mono caps `12px`). Tiles are `rounded-3xl` with a blurred navy glass fill (`backdrop-blur-md`) and a cyan border on hover. Stops are a `md:grid-cols-[5fr_7fr]` layout, with a gold left rule on the quotations. Stop titles are extra-bold uppercase sans at `text-5xl md:text-7xl`. Aerial images sit in `md:grid-cols-6` tiles, with large outlined "water" numerals.

## Palette (blue pill and AI section)

Use these values; do not introduce new colours without a reason.

- Navy background: `#04090F` (AI section).
- Ink (text on navy): `#E6FBFC`.
- Cyan accent: `#5CE1E6` (lines, borders, status, scan line).
- Track navy: `#0F1B33` (progress track, video background).
- Red accent: `#E8553D` (the red pill and the reel's progress line).
- Cream: `#FBF6EA` (light sections and the cream end of the transition).
- Butter: `#F4D35E` (numbers, highlights in cards, human-approval steps in diagrams).
- Coral text on dark: lighter than the red so it reads on navy.

Cards and panels on the navy background use cyan at low opacity, not solid fills:
- Fill: `rgba(92,225,230,0.04)`.
- Border: `1px solid rgba(92,225,230,0.3)`.
- Glow: `0 0 40px rgba(92,225,230,0.08)`.
- Unfinished work: dashed border `1px dashed rgba(92,225,230,0.4)`, and no glow.
- Rounded corners `rounded-2xl`. Padding `p-6 sm:p-10`.

## Type

- Headings: serif, italic, `font-normal`, `text-4xl md:text-5xl`, leading `1`.
- Section title: sans, light, uppercase, letter-spacing `0.06em`, `clamp(2rem,6vw,5rem)`.
- Body: sans, `text-base leading-relaxed`. Body paragraphs and list items use `text-justify`.
- Labels, tags and kickers: `text-[10px] font-semibold uppercase tracking-[0.2em] opacity-70`.
- Tags: pill shape, wrap to multiple rows, keep to terms a card backs.
- Labels, headings and tags are not justified. Body text is.

## Layout and HUD

- The AI section sits in a HUD dashboard: a header row with a mono kicker (`AI WORK, IN THE DASHBOARD`) and a status (`ONLINE`).
- Cards in the fan sit in corner-bracket frames. Opened card content appears below the fan.
- The machine backdrop is decorative: absolute, `-z-10`, `aria-hidden`. Let it extend past the screen edge; do not let it cause horizontal scroll.
- Diagrams are SVG with a `viewBox` and an `aria-label`. Each diagram has a text version in a disclosure (`<details>`) for screen readers and skimmers. Keep the text version.

## Flow diagrams (SVG)

Used by the agentic workflow card (`app/blue-pill/AgentDiagram.tsx`). Keep them readable before they are impressive.

- Layout: top-down flow. Sources in a row, the hub above or below them, the human step at the end. Each element has one job.
- Connectors: straight runs joined by rounded elbows (`route()` in `AgentDiagram.tsx`). No curves that cross other elements. One thin stroke (`1.5`), with a glow only when the line is the active one.
- Direction: arrowheads (`ag-arrow-c` cyan, `ag-arrow-b` butter) at the end of each connector. A node dot marks where a line starts or joins.
- Accent: cyan for reports, butter for the handoff and the human step only. Do not add a third accent.
- Blocks: raised keys (`Slab`) with a darker base, a bevelled inner edge and a lit top face (`keyFace` gradient). Warm gradient (`keyFaceWarm`) only on the human key.
- No clutter: no background grid, no window patterns, no glow halos on connectors, no dashed platform outlines, no labels that repeat what a neighbour says.
- Labels: printed on or directly beside their own shape, never between two shapes. A label near a tile must be clearly closer to that tile than to any other.
- Motion: travelling dots run along connectors (`Pulse`). Skip them under `prefers-reduced-motion`.
- Overflow: the SVG has a minimum width and scrolls sideways inside its card; check the right-hand elements at real pane widths.
- Checks: no text overlaps and no text outside the `viewBox`. Check with `getBBox` on the SVG text, and state any labels you could not check.

## Motion and transitions

- The reel's progress line is a CSS keyframe (`un-reel-bar`, 36s, linear, infinite). It pauses on hover, active and the pause checkbox. Respect `prefers-reduced-motion`.
- The bridge from the UN reel into the AI section is scroll-linked (`useScroll`, `useSpring`, `useTransform`). The line sticks, drifts down with scroll, turns from red to cyan, and the navy fade completes before the section reveals.
- Reveal uses `clipPath` from `inset(0% 0% 100% 0%)` to `inset(0% 0% 0% 0%)`, driven by scroll progress.
- Wrapper height sets the scroll length. A short wrapper makes the reveal stall at 0; use a tall wrapper with `offset: ["start start", "end end"]`.
- Intro overlays hide once the intro is done.

## Interaction

- Clicking a fan card opens it below the fan. Scroll the opened card into view.
- Interactive controls (play, reset, skip, run) are underlined text buttons with the accent colour, not filled buttons, except the primary "Run it".
- Video uses native controls, `playsInline`, `preload="metadata"`, with a poster and an `aria-label`.

## Checks before a change ships

Run these, not only the type check:
1. Type check: `timeout 110 npx tsc --noEmit -p . 2>&1 | grep "error TS" | grep -v "c.theme"` (the `c.theme` errors are pre-existing and excluded).
2. No horizontal overflow at desktop (about 615px and wider) and phone (375px). Check `document.documentElement.scrollWidth > innerWidth`.
3. No broken images.
4. Open each fan card and check the content mounts with no overflow outside the card.
5. Check the diagram text is not clipped (`getBBox` against the `viewBox`).
6. Console: errors from other sections (e.g. ScrollRings on the home page) are not this page's; note them and move on.
7. Reset the viewport to desktop after a mobile test.

## Things we decided

- The home page has two pills: red (experiential) and blue (beyond experiential, this page).
- The AI section has no "Skip to AI" button; the bridge is the way in.
- Unfinished work shows one status label, not two.
- The Workflow diagram is the client-brief process, with its text version kept for accessibility.
- Facts shown on the page must be confirmed by the author.
