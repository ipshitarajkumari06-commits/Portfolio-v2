import type { Metadata } from "next";
import Link from "next/link";
import Reveal from "@/components/motion/Reveal";
import BackPrompt from "@/components/collections/BackPrompt";

export const metadata: Metadata = {
  title: "Beyond experiential — Ipshita Rajkumari",
  description: "Beyond experiential: the blue pill.",
};

const NAVY = "#1B3350";
const NAVY_DEEP = "#0E1B2B";
const CREAM = "#F3EDE0";
const RULE_DARK = "rgba(243, 237, 224, 0.16)";
const RULE_LIGHT = "rgba(27, 51, 80, 0.18)";
const LABEL = "font-sans text-[12px] uppercase tracking-[0.16em]";

// The three areas of work. Copy and imagery are still to come; the blocks mark where each part sits.
const SECTIONS = [
  { id: "un-work", index: "01", label: "UN work", title: "UN work" },
  { id: "ai-work", index: "02", label: "AI work", title: "AI work" },
  { id: "global-communication", index: "03", label: "Global communication", title: "Global communication specialist work" },
];

export default function BluePillPage() {
  return (
    <main className="text-[#1A1A1A]" style={{ background: CREAM }}>
      <section
        className="relative overflow-hidden px-6 pb-28 pt-40 text-[#F3EDE0] sm:px-12"
        style={{ background: `radial-gradient(circle at 30% 20%, #2D5179, ${NAVY} 55%, ${NAVY_DEEP})` }}
      >
        <div
          aria-hidden="true"
          className="pointer-events-none absolute left-1/2 top-[52%] h-[min(80vw,640px)] w-[min(80vw,640px)] -translate-x-1/2 -translate-y-1/2 rounded-full"
          style={{ background: "radial-gradient(circle, rgba(94,127,158,0.42), transparent 68%)" }}
        />
        <div className="relative mx-auto max-w-6xl">
          <Reveal>
            <h1 className="font-serif text-[clamp(3.25rem,10vw,9rem)] font-light leading-[0.92]">Beyond experiential</h1>
          </Reveal>
          <Reveal delay={0.15}>
            <div className="mt-14 grid gap-8 border-t pt-8 sm:grid-cols-[1fr_2fr]" style={{ borderColor: RULE_DARK }}>
              <span className={`${LABEL} text-[#F3EDE0]/70`}>Three areas</span>
              <p className="max-w-xl font-sans text-lg font-light leading-relaxed text-[#F3EDE0]/85 md:text-xl">Copy to come.</p>
            </div>
          </Reveal>
        </div>
      </section>

      <div className="overflow-hidden border-y py-5" style={{ borderColor: RULE_LIGHT }} aria-label="Sections on this page">
        <div className="mx-auto flex max-w-6xl flex-wrap justify-between gap-x-10 gap-y-3 px-6 sm:px-12">
          {SECTIONS.map((s) => (
            <a key={s.id} href={`#${s.id}`} className="font-serif text-[clamp(18px,1.9vw,24px)] font-light underline-offset-4 hover:underline">
              {s.label}
            </a>
          ))}
        </div>
      </div>

      {SECTIONS.map((s, i) => {
        const dark = i === 1;
        const fg = dark ? CREAM : "#1A1A1A";
        const muted = dark ? "rgba(243,237,224,0.7)" : "rgba(26,26,26,0.6)";
        const rule = dark ? RULE_DARK : RULE_LIGHT;
        return (
          <section
            key={s.id}
            id={s.id}
            className="px-6 py-28 sm:px-12 md:py-36"
            style={{ background: dark ? `linear-gradient(160deg, ${NAVY}, ${NAVY_DEEP})` : CREAM, color: fg }}
          >
            <div className="mx-auto max-w-6xl">
              <Reveal>
                <div className="grid gap-6 border-t pt-6 sm:grid-cols-[1fr_3fr]" style={{ borderColor: rule }}>
                  <p className={`${LABEL}`} style={{ color: muted }}>
                    {s.index} / {SECTIONS.length}
                  </p>
                  <h2 className="font-serif text-[clamp(2.5rem,6vw,5.5rem)] font-light leading-[0.98]">{s.title}</h2>
                </div>
              </Reveal>
              <div className="mt-16 grid gap-12 md:grid-cols-[1fr_1.4fr] md:gap-20">
                <Reveal>
                  <p className="font-sans text-lg font-light leading-relaxed md:text-xl" style={{ color: muted }}>
                    Copy to come.
                  </p>
                </Reveal>
                <Reveal delay={0.1}>
                  <div
                    className="flex aspect-[4/3] items-center justify-center rounded-[18px]"
                    style={{ background: dark ? "rgba(243,237,224,0.08)" : "rgba(27,51,80,0.08)" }}
                  >
                    <span className={LABEL} style={{ color: muted }}>
                      Image to come
                    </span>
                  </div>
                </Reveal>
              </div>
            </div>
          </section>
        );
      })}

      <footer className="px-6 pb-20 pt-16 sm:px-12">
        <div className="mx-auto flex max-w-6xl flex-wrap items-center justify-between gap-6 border-t pt-8" style={{ borderColor: RULE_LIGHT }}>
          <Link href="/" className="font-sans text-[15px] uppercase tracking-[0.14em] underline underline-offset-4">
            Back to the home page
          </Link>
          <span className={LABEL} style={{ color: "rgba(26,26,26,0.6)" }}>
            Ipshita Rajkumari
          </span>
        </div>
      </footer>
      <BackPrompt question="Back to the home page, or on to the selected work?" back="/" next="/#selected-work" />
    </main>
  );
}
