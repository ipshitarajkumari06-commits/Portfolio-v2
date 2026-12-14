import FlowDiagram from "./FlowDiagram";
import WorkflowDiagram from "./WorkflowDiagram";
import AgentDiagram from "./AgentDiagram";
import AiCardFan from "./AiCardFan";
import MachineBackdrop from "./MachineBackdrop";
import type { Metadata } from "next";
import Area from "./Area";
import UNTabs from "./UNTabs";
import KeyholeIntro from "./KeyholeIntro";
import ReelFrame from "./ReelFrame";
import DescendLine from "./DescendLine";
import BackPrompt from "@/components/collections/BackPrompt";
import GlobalReach from "./GlobalReach";

export const metadata: Metadata = {
  title: "Beyond experiential — Ipshita Rajkumari",
  description: "Beyond experiential: the blue pill.",
};

const INK = "#0F1B33";
const CREAM = "#FBF6EA";
const NAVY = "#14284A";
const RED = "#E8553D";
const BUTTER = "#F4D35E";

// From the resume's Cross-Cultural Impact section. Dates left out, per the no-dates rule.
// Press and event coverage. The first two are from published articles; the last is from the resume.
const UN_APPEARANCES = [
  {
    title: "Represented India at the UN World Summit for Social Development, Doha",
    note: "The Assam Tribune",
    href: "https://x.com/assamtribuneoff/status/1988480992366199264",
  },
  {
    title: "Assam's Ipshita Rajkumari represents India at UN World Summit",
    note: "Ajmal IAS Academy",
    href: "https://ajmaliasacademy.in/assams-ipshita-rajkumari-represents-india-at-un-world-summit/",
  },
];

// From the resume. Dates left out, per the no-dates rule.
const UN_PAPERS = [
  {
    title: "People-Centred Economic Policies for Sustainable Development in the Northeast",
    note: "UN World Summit for Social Development, Doha. Coverage in four regional papers and two English-language national papers",
  },
  {
    title: "A Tapestry Woven in Eight Threads: The Unique Socio-Cultural and Economic Landscape of NE India",
    note: "UN Summit on Economic, Social and Cultural Rights, UN Headquarters, Geneva",
  },
];

const UN_EVENTS = [
  { title: "Represented India at the Human Rights Council", note: "UN Headquarters, Geneva" },
  { title: "Presented at the UN World Summit for Social Development", note: "Doha, Qatar" },
  { title: "Chief guest on UN Day", note: "Assam Women's University, Assam, India" },
];

// A placeholder photo box. Replace the inside with the real image when you have it.
function Slot({ label, className = "", tone = "light" }: { label: string; className?: string; tone?: "light" | "dark" }) {
  const dark = tone === "dark";
  return (
    <div
      className={`flex items-center justify-center border ${className}`}
      style={{ background: dark ? "rgba(251,246,234,0.08)" : "rgba(15,27,51,0.07)", borderColor: dark ? "rgba(251,246,234,0.35)" : "rgba(15,27,51,0.5)" }}
    >
      <span className="font-sans text-[10px] font-semibold uppercase tracking-[0.2em] opacity-60">{label}</span>
    </div>
  );
}

// A real photo that fills its box. Plain img, so it needs no image config.
function Photo({ src, alt, className = "", arch = false }: { src: string; alt: string; className?: string; arch?: boolean }) {
  return (
    <div
      className={`overflow-hidden ${arch ? "rounded-t-[999px]" : "border"} ${className}`}
      style={{ borderColor: "rgba(15,27,51,0.5)" }}
    >
      {/* eslint-disable-next-line @next/next/no-img-element */}
      <img src={src} alt={alt} className="h-full w-full object-cover" />
    </div>
  );
}

// A photo reel: a full-bleed film strip that drifts left to right on a loop. Pauses on hover, and stops for reduced motion.
function PhotoReel({ items }: { items: { src: string; alt: string; cap: string; href?: string; contain?: boolean }[] }) {
  // Film sprockets: small cream teeth along the top and bottom edges.
  // The strip is drawn twice, so the loop has no gap when it wraps.
  const loop = [...items, ...items];
  return (
    <div className="mt-14 -mx-6 w-screen sm:-mx-12">
      <style>{`
        @keyframes un-reel { from { transform: translateX(-50%); } to { transform: translateX(0); } }
        .un-reel-track { animation: un-reel 36s linear infinite; }
        .un-reel:hover .un-reel-track, .un-reel:active .un-reel-track, .un-reel:focus-within .un-reel-track, #un-reel-pause:checked ~ .un-reel .un-reel-track { animation-play-state: paused; }
        @keyframes un-reel-bar { from { transform: scaleX(0); } to { transform: scaleX(1); } }
        .un-reel-progress { animation: un-reel-bar 36s linear infinite; transform-origin: left; }
        body:has(#un-reel-pause:checked) .un-reel-progress, body:has(.un-reel:hover) .un-reel-progress, body:has(.un-reel:active) .un-reel-progress { animation-play-state: paused; }
        @media (prefers-reduced-motion: reduce) { .un-reel-progress { animation: none; } }
        .un-frame { transition: transform 400ms ease; }
        .un-frame:hover { transform: translateY(-4px); }
        @media (prefers-reduced-motion: reduce) { .un-reel-track { animation: none; } }
      `}</style>
      <input id="un-reel-pause" type="checkbox" className="peer sr-only" aria-label="Pause the photo reel" />
      <div className="flex items-baseline justify-between px-6 pb-4 sm:px-12">
        <span className="font-sans text-[10px] font-semibold uppercase tracking-[0.24em] opacity-60">Reel</span>
        <span className="flex items-center gap-4 font-sans text-[10px] font-semibold uppercase tracking-[0.24em] opacity-60">
          {String(items.length).padStart(2, "0")} frames
          <label htmlFor="un-reel-pause" className="cursor-pointer border px-2 py-1 opacity-100 focus-within:outline-2" style={{ borderColor: "currentColor" }}>
            <span className="inline peer-checked:hidden">Pause</span>
            <span className="hidden peer-checked:inline">Play</span>
          </label>
        </span>
      </div>
      <div className="un-reel relative overflow-hidden border-y py-6" style={{ background: CREAM, borderColor: "rgba(15,27,51,0.25)" }} aria-label="Photo reel">
        {/* Edge fades, so frames slide in and out of view rather than being cut. */}
        <div aria-hidden className="pointer-events-none absolute inset-y-0 left-0 z-10 w-16 sm:w-28" style={{ background: `linear-gradient(90deg, ${CREAM}, ${CREAM}00)` }} />
        <div aria-hidden className="pointer-events-none absolute inset-y-0 right-0 z-10 w-16 sm:w-28" style={{ background: `linear-gradient(270deg, ${CREAM}, ${CREAM}00)` }} />
        <ul className="un-reel-track flex w-max items-start gap-5 px-4 py-5">
          {loop.map((it, i) => {
            const dup = i >= items.length;
            return (
              <li key={`${it.src}-${i}`} className="un-frame w-[150px] shrink-0 sm:w-[210px]" aria-hidden={dup || undefined}>
                <figure>
                  <ReelFrame src={it.src} alt={it.alt} href={it.href} contain={it.contain} dup={dup} />
                  <figcaption className="mt-3 pb-1 text-center font-serif text-xl font-normal italic leading-none" style={{ color: INK }}>{it.cap}</figcaption>
                </figure>
              </li>
            );
          })}
        </ul>
      </div>
    </div>
  );
}

export default function BluePillPage() {
  return (
    <main style={{ background: CREAM, color: INK }}>
      <KeyholeIntro>
        <Area
          id="un-work"
          index={0}
          total={3}
          title="United Nations"
          titleSize="text-[clamp(4rem,13vw,13rem)]"
          titleClass="font-serif font-medium not-italic uppercase"
          showIndex={false}
          pinned={false}
          mediaAlign="start"
          bodyClass=""
          kicker=""
          bg={CREAM}
          fg={INK}
          accent={RED}
          media={
            <div className="relative h-[70vh] w-full md:h-[78vh]">
              <Photo
                src="/blue-pill/un/un-lounge.jpg"
                alt="Geneva lounge, UN"
                className="h-full w-full"
              />
            </div>
          }
        >
          <p className="font-serif text-3xl font-normal leading-[1.1] tracking-[-0.01em] md:text-5xl">
            Represents India as a <em className="font-light italic">UNESCO</em> Executive member.
          </p>

          <UNTabs papers={UN_PAPERS} events={UN_EVENTS} press={UN_APPEARANCES} />

          <PhotoReel
            items={[
              { src: "/blue-pill/un/un-badge-close.jpg", alt: "UN accreditation badge", cap: "Accreditation" },
              { src: "/blue-pill/un/un-geneva-sign.jpg", alt: "UN Headquarters, Geneva", cap: "Geneva" },
              { src: "/blue-pill/un/doha-summit.jpg", alt: "At the UN World Summit for Social Development, Doha", cap: "Doha" },
              { src: "/blue-pill/un/un-press-doha.jpg", alt: "Assamese newspaper clipping with a photo of Ipshita Rajkumari, reporting her paper at the UN World Summit for Social Development in Doha.", cap: "Press" },
              { src: "/blue-pill/un/un-press-clipping.jpg", alt: "Collage of Assamese newspaper clippings about Ipshita Rajkumari's UN paper, with her photo and a second article.", cap: "Press" },
              { src: "/blue-pill/linkedin/chief-guest-un-day.webp", alt: "LinkedIn post: Chief Guest on UN Day at Assam Women's University, with a photo of Ipshita Rajkumari speaking at a podium.", cap: "Chief guest", href: "https://www.linkedin.com/feed/update/urn:li:activity:7255185902627426305/", contain: true },
              { src: "/blue-pill/linkedin/assam-tribune.webp", alt: "LinkedIn post: a clipping from The Assam Tribune, 'Assam girl represents India in UN world summit', with a photo of Ipshita Rajkumari.", cap: "Assam Tribune", href: "https://www.linkedin.com/feed/update/urn:li:activity:7394274070738964480/", contain: true },
            ]}
          />
        </Area>
      </KeyholeIntro>

      <DescendLine>
      <Area
        id="ai-work"
        index={1}
        total={3}
        pinned={false}
        showIndex={false}
        title="Thinking with Machines"
        showCount={false}
        bg="#04090F"
        fg="#E6FBFC"
        accent="#5CE1E6"
        titleClass="font-sans font-light uppercase tracking-[0.06em]"
        titleSize="text-[clamp(2rem,6vw,5rem)]"
        mediaFull
        media={
          <div className="relative isolate">
            <MachineBackdrop className="absolute -inset-x-24 -inset-y-32 -z-10 h-[calc(100%+16rem)] w-[calc(100%+12rem)] opacity-100" />
            <AiCardFan heading="AI work, in the dashboard" cards={[
            { id: "jonaki", tag: "AI app", title: "Jonaki", content: (
            <article id="jonaki" className="grid gap-8 rounded-2xl p-6 sm:p-10" style={{ background: "rgba(92,225,230,0.04)", border: "1px solid rgba(92,225,230,0.3)", boxShadow: "0 0 40px rgba(92,225,230,0.08)" }}>
              <header className="grid gap-4 md:max-w-2xl">
                <h3 className="font-serif text-4xl font-normal italic leading-[1] md:text-5xl">Jonaki</h3>
                <p className="font-serif text-xl leading-snug md:text-2xl">Two modes, so presenters stay in control. Jonaki takes the stage when a presenter hands it over, and listens quietly when they take it back. An AI co-presenter for live client pitches.</p>
              </header>
              <div className="grid gap-6 font-sans text-base leading-relaxed md:grid-cols-2">
                <p className="text-justify">Jonaki was used live in a pitch to a luxury brand. Presenters fielded questions from the proposal while managing the room, and details are easy to lose. Flipping back or ahead through slides mid-answer is a hassle. Jonaki answers from the proposal, on screen or through the presenters, and scrolls to the exact section or slide to point at it. Unlike a meeting recorder, Jonaki works live during the pitch, not after it.</p>
                <p className="text-justify">For presenters, when a question wasn't understood, silent mode gave them a prompt. Asking Jonaki to go to a section replaced scrolling by hand. For the client, the moment Jonaki took over and showed how deep its knowledge went, the room lit up with excitement.</p>
                <p className="text-justify">The room has more than one screen, and Jonaki appears on all of them. When the screen splits, the client sees Jonaki beside the presenters. Automatic answers can flood a room and talk over the presenters, so Jonaki has two modes. In presenting mode, Jonaki takes over when a presenter hands it the stage: it answers from the proposal and points exactly where it is speaking. In silent mode, it listens, prompts answers for the presenters only, and flags moments of interest. Voices are used only with consent, to tag who said what in the minutes, and are kept private to the presenting team.</p>
                <p className="text-justify">My role: concept, experience design, creative direction and visual language.</p>
                <p className="text-justify">Tools: Claude and ChatGPT.</p>
              </div>
              <div className="grid gap-3">
                <p className="text-[10px] font-semibold uppercase tracking-[0.2em] opacity-70">How it works</p>
                <ol className="grid gap-3 sm:grid-cols-2">
                  <li className="text-justify"><span className="font-semibold">Listens:</span> follows the speaker and highlights the matching line in the proposal.</li>
                  <li className="text-justify"><span className="font-semibold">Suggests:</span> offers answers the presenters can use or leave.</li>
                  <li className="text-justify"><span className="font-semibold">Points:</span> moves to the matching section or slide and points to it.</li>
                  <li className="text-justify"><span className="font-semibold">Decides:</span> nothing reaches the room without a presenter in control.</li>
                  <li className="text-justify"><span className="font-semibold">Tags:</span> every point to its speaker, so the minutes are ready the moment the meeting ends.</li>
                </ol>
              </div>
              <FlowDiagram cream={CREAM} butter={BUTTER} red={RED} />
              <ol className="grid gap-4 font-sans text-sm leading-snug sm:grid-cols-3">
                <li className="text-justify"><span className="font-semibold">The room</span> is what the client sees: Jonaki and the figures on screen.</li>
                <li className="text-justify"><span className="font-semibold">The proposal</span> is the presenters' page, lighting up each sentence as Jonaki says it.</li>
                <li className="text-justify"><span className="font-semibold">The cockpit</span> is for presenters only: transcript, suggested answers and flagged moments of interest. The client never sees it.</li>
              </ol>
                            <video
                className="aspect-video w-full rounded-2xl border"
                style={{ borderColor: "rgba(251,246,234,0.35)", background: "#0F1B33" }}
                src="/blue-pill/jonaki/demo.mp4"
                poster="/blue-pill/jonaki/poster.png"
                controls
                playsInline
                preload="metadata"
                aria-label="Jonaki demo"
              />
              <ol className="grid gap-x-8 gap-y-0 md:grid-cols-3">
                {[
                  "Answered every question put to Jonaki from the proposal, and in silent mode suggested answers for the presenters.",
                  "Updated the minutes as figures came in, shared them the same day, and tagged each point to its speaker.",
                  "Read the room and flagged when interest peaked.",
                ].map((line, i) => (
                  <li key={line} className="flex gap-4 border-t py-5" style={{ borderColor: "rgba(251,246,234,0.2)" }}>
                    <span className="font-serif text-2xl italic leading-none" style={{ color: BUTTER }}>{String(i + 1).padStart(2, "0")}</span>
                    <span className="font-serif text-lg leading-snug md:text-xl">{line}</span>
                  </li>
                ))}
              </ol>
              <p className="font-sans text-[10px] font-semibold uppercase tracking-[0.2em] opacity-70">Experience design · AI product · Live presentation · Creative direction · Real-time AI</p>
              <p className="font-sans text-[10px] font-semibold uppercase tracking-[0.2em] opacity-70">© Ipshita Rajkumari. Concept and design. All rights reserved.</p>
            </article>
            ) },
            { id: "agentic-workflow", tag: "Process", title: "Agentic workflow", content: (
            <article className="grid min-w-0 grid-cols-[minmax(0,1fr)] gap-6 rounded-2xl p-6 font-sans text-base leading-relaxed sm:p-10" style={{ background: "rgba(92,225,230,0.04)", border: "1px solid rgba(92,225,230,0.3)" }}>
              <h3 className="font-serif text-4xl font-normal italic leading-[1] md:text-5xl">Agentic workflow</h3>
              <p className="text-justify">Five review agents and a lead reviewer keep this portfolio clean and working. None of them changes a file, and a human approves, skips or holds each item before anything changes.</p>
              <p className="text-justify">Each agent has one job: copy, design, outside references, site health and the live site.</p>
              <AgentDiagram />
              <div className="grid gap-2">
                <p className="text-justify">Each agent reports to the lead reviewer, which removes duplicates, flags conflicts and returns one list.</p>
                <ul className="list-disc space-y-2 pl-5 text-justify">
                  <li><span className="font-semibold">Copy stress test</span> (this card): 4 issues found, 4 fixed.</li>
                  <li><span className="font-semibold">Browser check</span> (diagram): no overlapping labels.</li>
                  <li><span className="font-semibold">Health check</span> (agents, skills, imports, image paths, git, type check): 6 agents (five reviewers and a lead reviewer) and 4 skill files present, no missing imports or images, type check passing.</li>
                  <li><span className="font-semibold">Live-site check</span> (19 routes, phone width): 6 issues found, 1 fixed (contact email now wraps on phones). 5 left unchanged by choice: the blue pill page has no main heading, and four case studies skip a heading level.</li>
                </ul>
              </div>
              <p className="text-justify">Tools: Claude.</p>
              <p className="text-[10px] font-semibold uppercase tracking-[0.2em] opacity-70">Human-in-the-loop · Evaluation · Process design</p>
            </article>
            ) },
            { id: "workflow", tag: "Process", title: "Workflow", content: (
            <section id="workflow" className="grid gap-6 rounded-2xl p-6 sm:p-10" style={{ background: "rgba(92,225,230,0.04)", border: "1px solid rgba(92,225,230,0.3)", boxShadow: "0 0 40px rgba(92,225,230,0.08)" }}>
              <h3 className="font-serif text-4xl font-normal italic leading-[1] md:text-5xl">Workflow</h3>
              <p className="font-sans text-sm leading-snug opacity-80 text-justify">An example of how a client brief moves from email to Closed. A human acts at the seven steps marked in gold.</p>
              <WorkflowDiagram cream={CREAM} butter={BUTTER} red={RED} />
              <p className="font-sans text-sm leading-snug opacity-80 text-justify">Claude checks, drafts and runs tools. A human reviews, approves, sends and sets the direction. The client sends the brief and replies.</p>
              <ul className="list-disc space-y-1 pl-5 font-sans text-sm leading-snug opacity-80 text-justify">
                <li><span className="font-semibold">Output:</span> 2 to 3 pitches a week.</li>
                <li><span className="font-semibold">Time:</span> about half the time per pitch.</li>
                <li><span className="font-semibold">Team:</span> down to two or three people, as AI made it possible.</li>
              </ul>
              <p className="font-sans text-sm leading-snug opacity-80 text-justify">Tools: Claude, ChatGPT, n8n to build the workflow, Nano Banana for images and Higgsfield for video.</p>
              <p className="font-sans text-[10px] font-semibold uppercase tracking-[0.2em] opacity-70">© Ipshita Rajkumari. Concept and design. All rights reserved.</p>
            </section>
            ) },
            { id: "stress-test", tag: "Evaluation", title: "Evaluating AI output", content: (
            <article className="grid gap-6 rounded-2xl p-6 font-sans text-base leading-relaxed sm:p-10" style={{ background: "rgba(92,225,230,0.04)", border: "1px solid rgba(92,225,230,0.3)" }}>
              <h3 className="font-serif text-4xl font-normal italic leading-[1] md:text-5xl">Evaluating AI output</h3>
              <p className="text-justify"><span className="font-semibold">Result:</span> 10 of 11 reviewed AI drafts changed.</p>
              <ol className="grid gap-3">
                <li className="text-justify"><span className="font-semibold">Test set:</span> every AI draft is compared against a fixed list of facts from the source material.</li>
                <li className="text-justify"><span className="font-semibold">Rubric:</span> each draft is judged on strategy, narrative, flow, grammar, visual language and repetition.</li>
                <li className="text-justify"><span className="font-semibold">Failure caught:</span> an AI draft stated a data-handling policy I had not confirmed. The policy stayed out of the copy until I confirmed it.</li>
              </ol>
                            <p className="text-justify"><span className="font-semibold">Design:</span> the layout is checked at two widths, desktop and phone, for overflow, spacing and readability.</p>
              <p className="text-justify"><span className="font-semibold">Copy:</span> each case is read against the same six points, so the cases read as one set.</p>
              <p className="text-[10px] font-semibold uppercase tracking-[0.2em] opacity-70">Evaluation</p>
              <p className="text-[10px] font-semibold uppercase tracking-[0.2em] opacity-70">© Ipshita Rajkumari. Concept and design. All rights reserved.</p>
            </article>
            ) },
            { id: "copy-skill", tag: "AI tool", title: "Copy skill", content: (
            <article className="grid gap-6 rounded-2xl p-6 font-sans text-base leading-relaxed sm:p-10" style={{ background: "rgba(92,225,230,0.04)", border: "1px solid rgba(92,225,230,0.3)" }}>
              <h3 className="font-serif text-4xl font-normal italic leading-[1] md:text-5xl">Copy skill</h3>
              <p className="text-justify">A skill that enforces my copy rules: concrete, facts only, and no change to locked case studies without my approval.</p>
              <p className="text-justify">Used whenever case-study copy is written or edited, so the voice stays mine rather than generic AI copy.</p>
              <div className="grid gap-3">
                <p className="text-[10px] font-semibold uppercase tracking-[0.2em] opacity-70">Brief and review</p>
                <p className="text-justify"><span className="font-semibold">Brief:</span> keep case-study copy free of repeated words, in my voice.</p>
                <p className="text-justify"><span className="font-semibold">First draft:</span> "assistant" repeated in the first paragraph.</p>
                <p className="text-justify"><span className="font-semibold">Review:</span> the second use was replaced with "It."</p>
              </div>
              <p className="text-justify">Tools: Claude.</p>
              <p className="text-[10px] font-semibold uppercase tracking-[0.2em] opacity-70">Prompt design · Copy and narrative</p>
              <p className="text-[10px] font-semibold uppercase tracking-[0.2em] opacity-70">© Ipshita Rajkumari. Concept and design. All rights reserved.</p>
            </article>
            ) },
            { id: "web-portfolio", tag: "AI-assisted production", title: "Web portfolio", content: (
            <article className="grid gap-6 rounded-2xl p-6 font-sans text-base leading-relaxed sm:p-10" style={{ background: "rgba(92,225,230,0.04)", border: "1px solid rgba(92,225,230,0.3)" }}>
              <h3 className="font-serif text-4xl font-normal italic leading-[1] md:text-5xl">Web portfolio</h3>
              <p className="text-justify">This portfolio is built with an AI coding assistant that drafts components, layout and copy. I review each change and request revisions. The site is live, and this is how it was made.</p>
              <p className="text-justify">Tools: Claude.</p>
              <p className="text-justify">Every change was type-checked before it was committed, and most were checked at two widths, desktop and phone.</p>
              <div className="grid gap-3">
                <p className="text-[10px] font-semibold uppercase tracking-[0.2em] opacity-70">Brief and review</p>
                <p className="text-justify"><span className="font-semibold">Brief:</span> describe the AI work plainly, with every claim checked against what was done.</p>
                <p className="text-justify"><span className="font-semibold">First draft:</span> "Every change was checked in the browser."</p>
                <p className="text-justify"><span className="font-semibold">Review:</span> changed to "most were checked in the browser," because not every change was.</p>
              </div>
              <div className="grid gap-3">
                <p className="text-[10px] font-semibold uppercase tracking-[0.2em] opacity-70">Design directions</p>
                <ol className="grid gap-3">
                  <li className="text-justify"><span className="font-semibold">One orb, two pills:</span> the home orb asks the reader to choose. Red pill plays the experiential work; blue pill opens beyond experiential, this page.</li>
                  <li className="text-justify"><span className="font-semibold">One continuous motion:</span> after a pick, the page moves forward from the orb into the work, without a restart.</li>
                  <li className="text-justify"><span className="font-semibold">Scroll as the story:</span> a keyhole intro and iris transitions open each section as you scroll.</li>
                  <li className="text-justify"><span className="font-semibold">Editorial type and dark glass:</span> large serif titles, with translucent cyan HUD panels for the AI section.</li>
                  <li className="text-justify"><span className="font-semibold">A style per case:</span> each case study takes its own visual language from the brand and the work's inspiration, not one house look.</li>
                </ol>
              </div>
                            <p className="text-justify">What it shows: how I use AI on real work and how I check the output.</p>
                            <p className="text-[10px] font-semibold uppercase tracking-[0.2em] opacity-70">© Ipshita Rajkumari. Concept and design. All rights reserved.</p>
            </article>
            ) },
            { id: "next", tag: "Coming soon", title: "Two AI products", content: (
            <article className="grid gap-6 rounded-2xl p-6 font-sans text-base leading-relaxed sm:p-10" style={{ background: "rgba(92,225,230,0.04)", border: "1px dashed rgba(92,225,230,0.4)" }}>
              <h3 className="font-serif text-4xl font-normal italic leading-[1] md:text-5xl">Two AI products</h3>
              <p className="text-justify">The open question for each: who it serves, and what it should adapt to or do for them.</p>
              <ul className="grid gap-2 text-justify">
                <li><span className="font-semibold">Adaptive AI for ADHD:</span> defining what it should adapt to, before anything is built.</li>
                <li><span className="font-semibold">AI app for events:</span> solving and shaping a new, seamless way to run event operations.</li>
              </ul>
              <p className="text-[10px] font-semibold uppercase tracking-[0.2em] opacity-70">AI product</p>
            </article>
            ) },
          ]} skills={["AI product", "Process design", "Evaluation", "Human-in-the-loop", "Creative direction", "Experience design", "Copy and narrative", "Content strategy", "Prompt design", "Real-time AI", "AI-assisted production"]} />
          </div>
        }
      >
      </Area>
      </DescendLine>


      <div className="px-6 pb-24 pt-16 sm:px-12 md:pt-24" style={{ background: "#000000", color: "#F3EDE0" }}>
        <GlobalReach />
        <BackPrompt question="Red Pill?" back="/#selected-work" next="/#concepts" redPill />
      </div>
    </main>
  );
}
