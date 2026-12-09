import Image from "next/image";
import { notFound } from "next/navigation";
import type { Metadata } from "next";
import { concepts } from "@/lib/collections/concepts";
import BackPrompt from "@/components/collections/BackPrompt";

// Concept notes. Each one is reached by clicking the concept panel on the homepage.
// Copy is DRAFT until the author approves it.

// The "scrapbook" layout: notebook paper, taped cards, polaroids and sticky notes. Used only where a concept sets style: "scrapbook".
const SCRAP_CSS = `
.scrap-lines {
  background-color: #F4C6D6;
  background-image:
    linear-gradient(to right, transparent 0 46px, rgba(224, 85, 122, 0.55) 46px 48px, transparent 48px),
    repeating-linear-gradient(to bottom, transparent 0 31px, rgba(70, 110, 190, 0.2) 31px 32px);
  overflow-x: clip;
}
.scrap-paper {
  position: relative;
  background: #FFFBF2;
  box-shadow: 0 12px 24px rgba(110, 20, 70, 0.18);
  padding: 28px;
}
.scrap-paper::before {
  content: "";
  position: absolute;
  top: -12px;
  left: 50%;
  width: 120px;
  height: 26px;
  transform: translateX(-50%) rotate(-3deg);
  background: rgba(255, 242, 122, 0.9);
  box-shadow: 0 1px 2px rgba(0, 0, 0, 0.08);
}
.scrap-polaroid {
  background: #FFFBF2;
  padding: 10px 10px 34px;
  box-shadow: 0 10px 20px rgba(110, 20, 70, 0.2);
  position: relative;
}
.scrap-polaroid::before {
  content: "";
  position: absolute;
  top: -10px;
  left: 50%;
  width: 70px;
  height: 20px;
  transform: translateX(-50%) rotate(4deg);
  background: rgba(255, 255, 255, 0.7);
  box-shadow: 0 1px 2px rgba(0, 0, 0, 0.06);
}
.scrap-sticky {
  background: #FFE97A;
  padding: 18px 20px;
  box-shadow: 0 10px 18px rgba(90, 60, 0, 0.18);
  color: #1F1F1C;
}
.scrap-tape {
  display: inline-block;
  background: rgba(255, 242, 122, 0.92);
  padding: 4px 14px;
  box-shadow: 0 1px 2px rgba(0, 0, 0, 0.08);
  color: #1F1F1C;
}
.scrap-underline {
  background-image: linear-gradient(to right, #B0306A, #B0306A);
  background-size: 100% 3px;
  background-repeat: no-repeat;
  background-position: 0 92%;
}
`;

const POLAROID_TILTS = [-2, 1.5, -1, 2, -1.5, 1];

export function generateStaticParams() {
  return concepts.map((c) => ({ slug: c.slug }));
}

export async function generateMetadata({ params }: { params: Promise<{ slug: string }> }): Promise<Metadata> {
  const { slug } = await params;
  const c = concepts.find((x) => x.slug === slug);
  return { title: c ? `${c.client}: ${c.label}` : "Concept" };
}

export default async function ConceptNote({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params;
  const c = concepts.find((x) => x.slug === slug);
  if (!c) notFound();

  const scrap = c.style === "scrapbook";
  const label = "font-mono text-[11px] uppercase tracking-[0.14em] opacity-70";

  return (
    <main
      className={scrap ? "scrap-lines min-h-screen" : "min-h-screen"}
      style={scrap ? { color: c.tone.fg } : { background: c.tone.bg, color: c.tone.fg }}
    >
      {scrap && <style dangerouslySetInnerHTML={{ __html: SCRAP_CSS }} />}
      <div className="mx-auto w-full max-w-[1200px] px-6 pb-24 pt-28 sm:px-12">
        <header className="mt-16 max-w-[52rem]">
          {scrap ? (
            <span className="scrap-tape font-mono text-[11px] uppercase tracking-[0.14em]">{c.label}</span>
          ) : (
            <p className="font-mono text-[11px] uppercase tracking-[0.14em] opacity-80">{c.label}</p>
          )}
          <h1 className="mt-4 font-serif text-[clamp(44px,8vw,112px)] font-light leading-[0.95]" style={{ color: c.tone.accent, textWrap: "balance" }}>
            {c.client}
          </h1>
          <p className="mt-8 font-serif text-[clamp(22px,3vw,36px)] font-light leading-[1.2]">“{c.quote}”</p>
          <p className="mt-6 font-serif text-[clamp(18px,2vw,24px)] font-light leading-snug opacity-90">{c.title}</p>
        </header>

        <section className="mt-16 grid gap-10 md:grid-cols-2">
          <div className={scrap ? "scrap-paper" : ""} style={scrap ? { color: "#1F1F1C", transform: "rotate(-0.6deg)" } : undefined}>
            <p className={label}>Structure</p>
            <p className="mt-3 text-justify font-sans text-[17px] leading-relaxed opacity-90">{c.structure}</p>
          </div>
          <div className={scrap ? "scrap-paper" : ""} style={scrap ? { color: "#1F1F1C", transform: "rotate(0.8deg)" } : undefined}>
            <p className={label}>Narrative</p>
            <p className="mt-3 text-justify font-sans text-[17px] leading-relaxed opacity-90">{c.narrative}</p>
          </div>
        </section>

        <section className="mt-16">
          <p className={label}>Highlights</p>
          {scrap ? (
            <ul className="mt-4 grid gap-6 sm:grid-cols-2">
              {c.highlights.map((h, i) => (
                <li key={h} className="scrap-sticky font-sans text-[16px]" style={{ transform: `rotate(${i % 2 ? 1.2 : -1.2}deg)` }}>
                  {h}
                </li>
              ))}
            </ul>
          ) : (
            <ul className="mt-4 grid gap-3 sm:grid-cols-2">
              {c.highlights.map((h) => (
                <li key={h} className="border-t pt-3 font-sans text-[16px]" style={{ borderColor: `${c.tone.fg}33` }}>
                  {h}
                </li>
              ))}
            </ul>
          )}
        </section>

        {/* The theme names, why they were chosen, and where they carry through the experience. */}
        {c.theme && (
          <section className={scrap ? "scrap-paper mt-16 max-w-[52rem]" : "mt-16 max-w-[52rem]"} style={scrap ? { color: "#1F1F1C", transform: "rotate(-0.4deg)" } : undefined}>
            {c.theme.images && (
              <div className={scrap ? "mb-10 grid grid-cols-1 gap-8 sm:grid-cols-2" : "mb-10 grid grid-cols-1 gap-3 sm:grid-cols-2"}>
                {c.theme.images.map((src, i) =>
                  scrap ? (
                    <div key={src} className="scrap-polaroid" style={{ transform: `rotate(${POLAROID_TILTS[i % POLAROID_TILTS.length]}deg)` }}>
                      <div className="relative aspect-[4/3] overflow-hidden">
                        <Image src={src} alt={`${c.theme?.names.join(", ")}, ${c.client}`} fill unoptimized sizes="(min-width: 768px) 33vw, 100vw" className={c.theme.fit === "contain" ? "object-contain" : "object-cover"} />
                      </div>
                    </div>
                  ) : (
                    <div key={src} className="relative aspect-[4/3] overflow-hidden rounded-[6px]">
                      <Image src={src} alt={`${c.theme?.names.join(", ")}, ${c.client}`} fill unoptimized sizes="(min-width: 768px) 33vw, 100vw" className={c.theme.fit === "contain" ? "object-contain" : "object-cover"} />
                    </div>
                  ),
                )}
              </div>
            )}
            <p className={label}>Theme</p>
            <p className={scrap ? "mt-4 font-serif text-[clamp(24px,3vw,36px)] font-light leading-tight scrap-underline inline-block" : "mt-4 font-serif text-[clamp(24px,3vw,36px)] font-light leading-tight"} style={{ color: c.tone.accent }}>
              {c.theme.names.join("  ·  ")}
            </p>
            <p className="mt-4 text-justify font-sans text-[17px] leading-relaxed opacity-90">{c.theme.why}</p>
            <ul className="mt-5 grid gap-3">
              {c.theme.translation.map((t) => (
                <li key={t} className="border-t pt-3 text-justify font-sans text-[16px] leading-relaxed" style={{ borderColor: scrap ? "#1F1F1C33" : `${c.tone.fg}33` }}>
                  {t}
                </li>
              ))}
            </ul>
          </section>
        )}

        {/* The walkthrough reads as one note; its images sit below as polaroids. Other concepts keep the moment-by-moment mood board. */}
        {c.walkthrough && (
          <section className={scrap ? "scrap-paper mt-16 max-w-[52rem]" : "mt-16 max-w-[52rem]"} style={scrap ? { color: "#1F1F1C", transform: "rotate(0.5deg)" } : undefined}>
            <p className={label}>Walkthrough</p>
            <p className="mt-4 text-justify font-sans text-[17px] leading-relaxed opacity-90">{c.walkthrough}</p>
            <div className={scrap ? "mt-10 grid grid-cols-2 gap-x-6 gap-y-10 md:grid-cols-3" : "mt-8 grid grid-cols-2 gap-3 md:grid-cols-3"}>
              {c.moodBoard.flatMap((m) => m.images).map((src, i) =>
                scrap ? (
                  <div key={i} className="scrap-polaroid" style={{ transform: `rotate(${POLAROID_TILTS[i % POLAROID_TILTS.length]}deg)` }}>
                    <div className="relative aspect-[4/3] overflow-hidden">
                      <Image src={src} alt={`${c.client} concept image`} fill sizes="(min-width: 768px) 33vw, 50vw" className={src.includes("stage-elle-o-gate") ? "object-contain" : "object-cover"} />
                    </div>
                  </div>
                ) : (
                  <div key={i} className="relative aspect-[4/3] overflow-hidden rounded-[6px]">
                    <Image src={src} alt={`${c.client} concept image`} fill sizes="(min-width: 768px) 33vw, 50vw" className={src.includes("stage-elle-o-gate") ? "object-contain" : "object-cover"} />
                  </div>
                ),
              )}
            </div>
          </section>
        )}

        {!c.walkthrough && c.moodBoard.length > 0 && (
          <section className="mt-16">
            <p className={label}>Mood board</p>
            <div className="mt-6 grid gap-12">
              {c.moodBoard.map((m) => (
                <div key={m.moment}>
                  <h2 className="font-serif text-[clamp(24px,3vw,36px)] font-light leading-tight" style={{ color: c.tone.accent }}>
                    {m.moment}
                  </h2>
                  <p className="mt-3 max-w-[40rem] text-justify font-sans text-[16px] leading-relaxed opacity-90">{m.why}</p>
                  {m.images.length > 0 && (
                    <div className="mt-5 grid grid-cols-2 gap-3 md:grid-cols-3">
                      {m.images.map((src) => (
                        <div key={src} className="relative aspect-[4/3] overflow-hidden rounded-[6px]">
                          <Image src={src} alt={`${m.moment}, ${c.client}`} fill sizes="(min-width: 768px) 33vw, 50vw" className={m.fit === "contain" ? "object-contain" : "object-cover"} />
                        </div>
                      ))}
                    </div>
                  )}
                </div>
              ))}
            </div>
          </section>
        )}

        {/* Back returns to the concepts section; next is a placeholder until the next section is built. */}
        <div className="mt-16">
          <BackPrompt question="Want to see more of the concepts, or move on to the next section?" back="/#concepts" next="/contact" previous="/?case=tata-one-world#selected-work" />
        </div>

        <p className="mt-16 font-mono text-[11px] opacity-60">Draft copy, pending approval. Concept only, not executed.</p>
      </div>
    </main>
  );
}
