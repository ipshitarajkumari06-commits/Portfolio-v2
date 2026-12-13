import FlowDiagram from "./FlowDiagram";
import WorkflowDiagram from "./WorkflowDiagram";
import AiCardFan from "./AiCardFan";
import MachineBackdrop from "./MachineBackdrop";
import type { Metadata } from "next";
import Area from "./Area";
import UNTabs from "./UNTabs";
import KeyholeIntro from "./KeyholeIntro";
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
        .un-reel:hover .un-reel-track, #un-reel-pause:checked ~ .un-reel .un-reel-track { animation-play-state: paused; }
        .un-frame { transition: transform 400ms ease; }
        .un-reel-progress { animation: un-reel-bar 36s linear infinite; }
        @keyframes un-reel-bar { from { transform: scaleX(0); } to { transform: scaleX(1); } }
        #un-reel-pause:checked ~ div .un-reel-progress, .un-reel:hover ~ div .un-reel-progress { animation-play-state: paused; }
        @media (prefers-reduced-motion: reduce) { .un-reel-progress { animation: none; } }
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
                  {it.contain ? (
                    // Screenshots keep their full frame, so nothing is cropped out.
                    <a href={it.href} target={it.href ? "_blank" : undefined} rel={it.href ? "noreferrer" : undefined} tabIndex={dup ? -1 : undefined} className="block w-full">
                      {/* eslint-disable-next-line @next/next/no-img-element */}
                      <img src={it.src} alt={dup ? "" : it.alt} className="block h-auto w-full" />
                    </a>
                  ) : (
                    <div className="relative aspect-[4/5] w-full overflow-hidden bg-[#0F1B33]/5">
                      {/* eslint-disable-next-line @next/next/no-img-element */}
                      <img src={it.src} alt={dup ? "" : it.alt} className="absolute inset-0 h-full w-full object-cover" />
                    </div>
                  )}
                  <figcaption className="mt-3 pb-1 text-center font-serif text-xl font-normal italic leading-none" style={{ color: INK }}>{it.cap}</figcaption>
                </figure>
              </li>
            );
          })}
        </ul>
      </div>
      <div aria-hidden className="mx-6 mt-4 h-px overflow-hidden bg-[#0F1B33]/15 sm:mx-12">
        <div className="un-reel-progress h-full origin-left bg-[#E8553D]" />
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



      <Area
        id="ai-work"
        index={1}
        total={3}
        pinned={false}
        showIndex={false}
        title="Thinking with Machines"
        kicker=""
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
                <p className="font-serif text-xl leading-snug md:text-2xl">An AI co-presenter that turns a client pitch into a live, guided experience.</p>
              </header>
              <div className="grid gap-6 font-sans text-base leading-relaxed md:grid-cols-2">
                <p>I built Jonaki for meetings. In a pitch, presenters have to answer questions from the proposal while managing the room, and details are easy to lose. Jonaki is an AI co-presenter: she answers questions from the proposal on screen or through the presenters, and the minutes are ready the moment the meeting ends.</p>
                <p>Used live in a pitch to a luxury brand. In silent mode she listened and suggested answers for the presenters to use. The client moved on to the next stage.</p>
                <p>One presence across every screen, so when the screen is split, the client sees how Jonaki works next to the presenters. Two modes: other assistants answer whenever they hear something, which creates chaos in a room. Silent mode keeps her quiet and gives presenters prompts for exactly what the client asked, in case one needs help. The human is always in control, and voices are consented to and kept private to the presenting team.</p>
                <p>My role: concept, experience design, creative direction and visual language.</p>
              </div>
              <div className="grid gap-3">
                <p className="text-[10px] font-semibold uppercase tracking-[0.2em] opacity-70">How it works</p>
                <ol className="grid gap-3 md:grid-cols-3">
                  <li className="text-justify"><span className="font-semibold">Listens and matches:</span> follows the pitch and links what is said to the proposal.</li>
                  <li className="text-justify"><span className="font-semibold">Suggests, never decides:</span> presenters choose what, if anything, to use.</li>
                  <li className="text-justify"><span className="font-semibold">Guardrails:</span> nothing reaches the room without a presenter in control, and voices are consented and kept private.</li>
                </ol>
              </div>
              <FlowDiagram cream={CREAM} butter={BUTTER} red={RED} />
              <ol className="grid gap-4 font-sans text-sm leading-snug sm:grid-cols-3">
                <li><span className="font-semibold">The room</span> is what the client sees: Jonaki and the figures she shows.</li>
                <li><span className="font-semibold">The proposal</span> is the presenters' page, lighting up each sentence as she says it.</li>
                <li><span className="font-semibold">The cockpit</span> is for presenters only: transcript, suggested answers and the room read. The client never sees it.</li>
              </ol>
              <p className="font-sans text-[10px] font-semibold uppercase tracking-[0.2em] opacity-70">What the room sees / What only you see</p>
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
                  "Answered every question put to her from the proposal, and in silent mode suggested answers for the presenters to use",
                  "Minutes updated as figures came in, shared the same day, with each point tagged to the speaker",
                  "Read the room and flagged when interest peaked",
                ].map((line, i) => (
                  <li key={line} className="flex gap-4 border-t py-5" style={{ borderColor: "rgba(251,246,234,0.2)" }}>
                    <span className="font-serif text-2xl italic leading-none" style={{ color: BUTTER }}>{String(i + 1).padStart(2, "0")}</span>
                    <span className="font-serif text-lg leading-snug md:text-xl">{line}</span>
                  </li>
                ))}
              </ol>
              <p className="font-sans text-[10px] font-semibold uppercase tracking-[0.2em] opacity-70">Experiential design · AI product · Live presentation · Creative direction · Real-time interfaces</p>
              <p className="font-sans text-[10px] font-semibold uppercase tracking-[0.2em] opacity-70">© Ipshita Rajkumari. Concept and design. All rights reserved.</p>
            </article>
            ) },
            { id: "workflow", tag: "Process", title: "Workflow", content: (
            <section id="workflow" className="grid gap-6 rounded-2xl p-6 sm:p-10" style={{ background: "rgba(92,225,230,0.04)", border: "1px solid rgba(92,225,230,0.3)", boxShadow: "0 0 40px rgba(92,225,230,0.08)" }}>
              <h3 className="font-serif text-4xl font-normal italic leading-[1] md:text-5xl">Workflow</h3>
              <WorkflowDiagram cream={CREAM} butter={BUTTER} red={RED} />
              <div className="grid gap-3">
                <p className="text-[10px] font-semibold uppercase tracking-[0.2em] opacity-70">A real run: this site</p>
                <ol className="grid gap-3 md:grid-cols-5">
                  <li className="text-justify"><span className="font-semibold">Brief:</span> remove the "AI draft, human check" line and retitle the panel.</li>
                  <li className="text-justify"><span className="font-semibold">AI draft:</span> the change to the heading and panel label.</li>
                  <li className="text-justify"><span className="font-semibold">Your review:</span> you asked for the heading to read "Workflow."</li>
                  <li className="text-justify"><span className="font-semibold">Checks:</span> layout and wording checked before release.</li>
                  <li className="text-justify"><span className="font-semibold">Shipped:</span> commit 6b50ab8.</li>
                </ol>
              </div>
              <p className="font-sans text-sm leading-snug opacity-80">The AI does the first pass. A person checks every output before it goes live.</p>
              <p className="font-sans text-[10px] font-semibold uppercase tracking-[0.2em] opacity-70">© Ipshita Rajkumari. Concept and design. All rights reserved.</p>
            </section>
            ) },
            { id: "adhd-app", tag: "In progress", title: "Adaptive AI for ADHD", content: (
            <article className="grid gap-6 rounded-2xl p-6 font-sans text-base leading-relaxed sm:p-10" style={{ background: "rgba(92,225,230,0.04)", border: "1px dashed rgba(92,225,230,0.4)" }}>
              <h3 className="font-serif text-4xl font-normal italic leading-[1] md:text-5xl">Adaptive AI for ADHD</h3>
              <p className="text-justify">In ideation. Before anything is built, I am defining who it is for and what it should adapt to.</p>
              <p className="text-[10px] font-semibold uppercase tracking-[0.2em] opacity-70">Product design · AI · Research</p>
            </article>
            ) },
            { id: "events-app", tag: "In progress", title: "AI app for events", content: (
            <article className="grid gap-6 rounded-2xl p-6 font-sans text-base leading-relaxed sm:p-10" style={{ background: "rgba(92,225,230,0.04)", border: "1px dashed rgba(92,225,230,0.4)" }}>
              <h3 className="font-serif text-4xl font-normal italic leading-[1] md:text-5xl">AI app for events</h3>
              <p className="text-justify">In the making. Before anything is built, I am defining the event brief and what the app should do for guests and the team.</p>
              <p className="text-[10px] font-semibold uppercase tracking-[0.2em] opacity-70">Event design · AI · Product</p>
            </article>
            ) },
            { id: "stress-test", tag: "Evaluation", title: "Evaluating AI output", content: (
            <article className="grid gap-6 rounded-2xl p-6 font-sans text-base leading-relaxed sm:p-10" style={{ background: "rgba(92,225,230,0.04)", border: "1px solid rgba(92,225,230,0.3)" }}>
              <h3 className="font-serif text-4xl font-normal italic leading-[1] md:text-5xl">Evaluating AI output</h3>
              <ol className="grid gap-3">
                <li className="text-justify"><span className="font-semibold">Test set:</span> every AI draft is checked against a fixed list of facts from the source material before it ships.</li>
                <li className="text-justify"><span className="font-semibold">Rubric:</span> each draft is judged on facts, voice, repeated words and tone, and whether it lectures the reader.</li>
                <li className="text-justify"><span className="font-semibold">Failure caught:</span> an AI draft stated a data-handling policy I had not confirmed. It came out until I confirmed it.</li>
              </ol>
              <p className="text-justify"><span className="font-semibold">Design stress tests:</span> the layout is checked at three widths for overflow, spacing and readability before release.</p>
              <p className="text-justify"><span className="font-semibold">Copy stress tests:</span> each case is checked for flow, narrative, grammar, facts and tone, and compared with the other cases.</p>
              <p className="text-[10px] font-semibold uppercase tracking-[0.2em] opacity-70">Evaluation · QA · Interaction testing</p>
              <p className="text-[10px] font-semibold uppercase tracking-[0.2em] opacity-70">© Ipshita Rajkumari. Concept and design. All rights reserved.</p>
            </article>
            ) },
            { id: "copy-skill", tag: "AI tool", title: "Copy skill", content: (
            <article className="grid gap-6 rounded-2xl p-6 font-sans text-base leading-relaxed sm:p-10" style={{ background: "rgba(92,225,230,0.04)", border: "1px solid rgba(92,225,230,0.3)" }}>
              <h3 className="font-serif text-4xl font-normal italic leading-[1] md:text-5xl">Copy skill</h3>
              <p className="text-justify">A Claude skill that enforces my copy rules: concrete, facts only, no lecturing the reader, and no change to locked case studies without my approval.</p>
              <p className="text-justify">Used whenever case-study copy is written or edited, so the voice stays mine rather than generic AI copy.</p>
              <p className="text-[10px] font-semibold uppercase tracking-[0.2em] opacity-70">Prompt design · Editorial · Copy</p>
              <p className="text-[10px] font-semibold uppercase tracking-[0.2em] opacity-70">© Ipshita Rajkumari. Concept and design. All rights reserved.</p>
            </article>
            ) },
            { id: "web-portfolio", tag: "AI-assisted production", title: "Web portfolio", content: (
            <article className="grid gap-6 rounded-2xl p-6 font-sans text-base leading-relaxed sm:p-10" style={{ background: "rgba(92,225,230,0.04)", border: "1px solid rgba(92,225,230,0.3)" }}>
              <h3 className="font-serif text-4xl font-normal italic leading-[1] md:text-5xl">Web portfolio</h3>
              <p className="text-justify">This portfolio is built with an AI coding assistant. It drafts components, layout and copy; I review each change, ask for revisions, and decide what ships.</p>
              <p className="text-justify">Every change was type-checked before I committed it, and most were checked in the browser at desktop and phone widths. Nothing was pushed without my approval.</p>
              <div className="grid gap-3">
                <p className="text-[10px] font-semibold uppercase tracking-[0.2em] opacity-70">Design directions</p>
                <ol className="grid gap-3">
                  <li className="text-justify"><span className="font-semibold">One orb, two pills:</span> the home orb asks the reader to choose. Red pill plays the experiential work; blue pill opens beyond experiential, this page.</li>
                  <li className="text-justify"><span className="font-semibold">One continuous motion:</span> after a pick, the page moves forward from the orb through the work, rather than jumping back to the start and scrolling the same parts again.</li>
                  <li className="text-justify"><span className="font-semibold">Scroll as the story:</span> a keyhole intro and iris transitions open each section as you scroll.</li>
                  <li className="text-justify"><span className="font-semibold">Editorial type and dark glass:</span> large serif titles, with translucent cyan HUD panels for the AI section.</li>
                  <li className="text-justify"><span className="font-semibold">A style per case:</span> each case study takes its own visual language from the brand and the work's inspiration, not one house look.</li>
                </ol>
              </div>
              <div className="grid gap-3">
                <p className="text-[10px] font-semibold uppercase tracking-[0.2em] opacity-70">Skills I built</p>
                <p className="text-justify"><span className="font-semibold">portfolio-copy:</span> a skill that writes in my voice, not generic AI copy: concrete, facts only, no lecturing the reader, and no change to locked case studies without my say.</p>
              </div>
              <p className="text-justify">What it shows: I can direct AI through real product work, keep the decisions human, and test before anything goes live.</p>
                            <p className="text-[10px] font-semibold uppercase tracking-[0.2em] opacity-70">© Ipshita Rajkumari. Concept and design. All rights reserved.</p>
            </article>
            ) },
          ]} skills={["Creative direction", "Experience design", "Copy and narrative", "Prompt design", "Real-time AI", "Human-in-the-loop", "Evaluation", "AI-assisted production"]} />
          </div>
        }
      >
      </Area>


      <div className="px-6 pb-24 pt-16 sm:px-12 md:pt-24" style={{ background: "#000000", color: "#F3EDE0" }}>
        <GlobalReach />
        <BackPrompt question="Red Pill?" back="/#selected-work" next="/#concepts" redPill />
      </div>
    </main>
  );
}
