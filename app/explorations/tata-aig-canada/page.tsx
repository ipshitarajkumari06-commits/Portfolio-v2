import type { Metadata } from "next";
import type { CSSProperties } from "react";
import Image from "next/image";
import Container from "@/components/layout/Container";
import Display from "@/components/typography/Display";
import Kicker from "@/components/typography/Kicker";
import Reveal from "@/components/motion/Reveal";
import BackPrompt from "@/components/collections/BackPrompt";
import { tataAigCanada as c } from "@/lib/collections/tata-aig-canada";
import { CountUp, CursorDot, DayTimeline, ReadingProgress, RevealWords, RouteNav, ScrollWords, SeaBackdrop, SpotCard, Underwater, ZoomImage } from "./interactive";

// Ocean palette: the page's own --bg and --fg, so every section follows the water.
const OCEAN: CSSProperties = {
  ["--bg" as string]: "4 32 47",
  ["--fg" as string]: "243 237 224",
  backgroundColor: "#03263D",
  backgroundImage:
    "radial-gradient(ellipse at 50% 0%, rgba(14,77,100,0.6), transparent 60%), repeating-radial-gradient(circle at 30% 20%, rgba(168,220,224,0.035) 0 1px, transparent 1px 7px)",
};

const BODY = "font-sans text-left md:text-justify hyphens-auto text-lg font-light leading-relaxed text-fg/95 md:text-xl [text-shadow:0_1px_12px_rgba(3,38,61,0.6)]";
const LABEL = "inline-flex items-center gap-2 rounded-full border border-[#A8DCE0]/40 bg-[#03263D]/40 px-3 py-1 font-mono text-[12px] uppercase tracking-[0.14em] text-[#A8DCE0]";
// One tile treatment for every card: frosted glass that lifts on hover.
const TILE = "ocean-tile rounded-3xl border border-white/10 p-6 backdrop-blur-md transition-colors duration-500 hover:border-[#A8DCE0]/50 md:p-8";

export const metadata: Metadata = {
  title: `${c.title} — ${c.discipline}`,
  description: c.answer,
};

function Figure({ src, alt, caption, contain, width, height }: { src: string; alt: string; caption: string; contain?: boolean; width?: number; height?: number }) {
  return (
    <figure className="group">
      <ZoomImage src={src} alt={alt}>
        {contain && width && height ? (
          <div className="overflow-hidden rounded-2xl border border-white/10">
            <Image src={src} alt={alt} width={width} height={height} sizes="(min-width: 768px) 50vw, 100vw" className="h-auto w-full transition duration-700 group-hover:scale-[1.02]" />
          </div>
        ) : (
          <div className="relative aspect-[4/3] w-full overflow-hidden rounded-2xl border border-white/10">
            <Image src={src} alt={alt} fill sizes="(min-width: 768px) 50vw, 100vw" className="object-cover transition duration-700 ease-out group-hover:scale-110" />
          </div>
        )}
      </ZoomImage>
      {caption && <figcaption className="mt-3 font-sans text-xs font-light text-fg/70">{caption}</figcaption>}
    </figure>
  );
}

// What the trip added to each day's experience, beyond the itinerary.
const ENCHANT_LINE = "At the “Enchant US” wall, each guest pressed a thumb print in the shade of their choice, and the prints together made up the wall.";

const DAYS = [
  { day: "1", added: "The welcome gala, Eras of Cinema", note: "Each group danced out an era, from the 70s to the 2000s, under a Bollywood and Hollywood theme", tags: [{ label: "The Enchant US wall", href: "#enchant-wall" }] },
  { day: "2", added: "The burger challenge", note: "Burger flags and venue branding at Hard Rock Café" },
  { day: "3", added: "Table-mat games", note: "Tata AIG branding at Boston Pizza, and a flag on the jet boat" },
  { day: "4", added: "A trivia book in the air", note: "Quizzes and puzzles on the flight, a guided city tour, then a live set at dinner" },
  { day: "5", added: "The Halloween gala, Lost Lake games", tags: [{ label: "Sea-to-Sky Gondola", href: "#stop-2" }, { label: "Lost Lake", href: "#stop-2" }], note: "The group split for the day, and Lost Lake hosted tug of war, Hula Hoop and live Jenga. The Halloween night had a Best Dressed costume contest, a Monster Freeze dance, a Mummy Challenge and a Trick or Treat Relay" },
  { day: "6", added: "Game-a-thon night", note: "Minute to Win It and Bluff Master", tags: [{ label: "Flyover Canada", href: "#stop-2" }, { label: "Capilano Suspension Bridge", href: "#stop-2" }] },
  { day: "7", added: "The pre-Diwali farewell", note: "A shopping day at the McArthur Designer Shopping Outlet, then a farewell dinner in festive best, from sarees to Indo-western fusion. A fashion show, a dance showdown and a live set in the Westin Bayshore ballroom" },
  { day: "8", added: "The bumper prize", note: "The last-day draw for everyone who collected stamps, then check-out with the passport souvenir in hand" },
];

// Threads that run across several days, shown under the day nodes.
const THREADS = [
  { label: "The game-a-thon", from: 0, to: 6, color: "#C9A46A", href: "#stop-0" },
  { label: "The passport", from: 0, to: 7, color: "#A8DCE0", href: "#stop-3" },
  { label: "The photo and reel challenge", from: 0, to: 6, color: "#E7D7B8", href: "#whole-trip" },
];

export default function TataAigCanadaPage() {
  return (
    <main style={OCEAN} className="relative isolate overflow-x-clip text-fg">
      <Underwater />
      <ReadingProgress />
      <CursorDot />

      <SeaBackdrop src="/images/tata-aig-canada/yacht-aerial.webp">
      {/* Hero: the headline sits on the sea */}
      <header className="relative flex min-h-[100svh] flex-col justify-end pb-16 pt-32 md:pb-24">
        <Container>
          <Reveal>
            <Kicker className="!font-serif !italic !normal-case !tracking-normal text-xl text-[#A8DCE0]">{c.kicker}</Kicker>
            <span className="mt-2 block font-mono text-[12px] uppercase tracking-[0.3em] text-[#A8DCE0]/80">{c.discipline}</span>
          </Reveal>
          <Display as="h1" className="mt-8 !font-sans font-extrabold uppercase leading-[0.9] tracking-tight text-[#F3FBFC] !text-[clamp(3rem,9.5vw,9rem)]">
            <RevealWords text={c.title} />
          </Display>
          <div className="mt-16 flex items-center gap-3" aria-hidden="true">
            <span className="h-px w-16 origin-left animate-pulse bg-[#C9A46A]" />
          </div>
        </Container>
      </header>

      <Container>
        {/* Answer: each word lights up as you scroll */}
        <section className="mt-section">
          <ScrollWords
            text={c.answer}
            className="max-w-6xl font-sans text-4xl font-semibold leading-[1.05] tracking-tight text-left sm:text-left md:text-justify hyphens-auto md:text-7xl"
          />
        </section>

        {/* Bento: brief, photo, scale, role and contrast. The stat numerals ripple like water. */}
        <style dangerouslySetInnerHTML={{ __html: `
          @keyframes water-drift {
            from { background-position: 30% 20%; background-size: 130% auto }
            to { background-position: 70% 80%; background-size: 165% auto }
          }
          /* Deep ocean water, drawn in CSS: no photo, so no ship. */
          .ocean-tile {
            background-color: #041E33;
            position: relative;
            background-image:
              radial-gradient(ellipse 80% 45% at 25% 85%, rgba(20,110,150,0.5), transparent 70%),
              radial-gradient(ellipse 70% 40% at 80% 35%, rgba(12,80,120,0.45), transparent 70%),
              linear-gradient(180deg, transparent 0%, rgba(3,30,52,0.6) 100%);
            background-size: 140% 140%;
            animation: ocean-drift 14s ease-in-out infinite alternate;
          }
          /* Swell crests slide across the tile. The strip holds two identical halves and moves one
             half, so the loop is seamless. */
          .ocean-tile::before {
            content: "";
            position: absolute;
            inset: -10% 0;
            width: 200%;
            background-image: linear-gradient(100deg, transparent 35%, rgba(150,215,230,0.10) 50%, transparent 65%);
            background-size: 50% 100%;
            background-repeat: repeat-x;
            pointer-events: none;
            animation: swell-slide 16s linear infinite;
          }
          @keyframes swell-slide {
            from { transform: translateX(0) }
            to { transform: translateX(-50%) }
          }
          @keyframes ocean-drift {
            from { background-position: 20% 10%, 80% 90%, 0 0 }
            to { background-position: 60% 70%, 30% 20%, 0 0 }
          }
          @media (prefers-reduced-motion: reduce) {
            .water-num, .ocean-tile { animation: none !important }
            .ocean-tile::before { animation: none !important }
          }
        `}} />
        <section className="mt-section">
          <div className="grid gap-4 md:grid-cols-6">
            <SpotCard className={`${TILE} md:col-span-4`}>
              <p className={LABEL}>The brief</p>
              {c.brief.map((p) => (
                <p key={p} className={`${BODY} mt-6`}>{p}</p>
              ))}
            </SpotCard>

            <figure className="group relative min-h-[260px] overflow-hidden rounded-3xl border border-white/10 md:col-span-2">
              <Image src={c.heroImage.src} alt={c.heroImage.alt} fill sizes="(min-width: 768px) 33vw, 100vw" className="object-cover transition duration-700 group-hover:scale-105" />
            </figure>

            {c.scale.map((s) => (
              <SpotCard key={s.label} className={`${TILE} md:col-span-2`}>
                <p
                  className="water-num bg-[url('/images/tata-aig-canada/yacht-aerial.webp')] bg-cover bg-center bg-clip-text font-sans text-8xl font-black leading-none tracking-tight text-transparent brightness-[1.8] saturate-150 md:text-[9rem]"
                  style={{ animation: "water-drift 9s ease-in-out infinite alternate" }}
                >
                  <CountUp value={s.value} />
                </p>
                <p className="mt-3 font-mono text-[12px] uppercase tracking-[0.14em] text-fg/70">{s.label}</p>
              </SpotCard>
            ))}

            <SpotCard className={`${TILE} md:col-span-3`}>
              <p className={LABEL}>The role</p>
              {c.role.map((p) => (
                <p key={p} className={`${BODY} mt-6`}>{p}</p>
              ))}
            </SpotCard>

            <SpotCard className={`${TILE} flex items-center md:col-span-3`}>
              <ScrollWords text={c.contrast} className="font-serif text-3xl font-light leading-tight tracking-tight text-left md:text-justify hyphens-auto md:text-5xl" />
            </SpotCard>
          </div>
        </section>

        {/* Arrival */}
        <section id="arrival" className="mt-section scroll-mt-28">
          <SpotCard className={`${TILE} md:p-14`}>
            <p className={LABEL}>Arrival</p>
            {c.arrival.map((p) => (
              <p key={p} className={`${BODY} mt-6 max-w-4xl`}>
                {p.includes(ENCHANT_LINE) ? (
                  <>
                    {p.split(ENCHANT_LINE)[0]}
                    <span id="enchant-wall" className="rounded-sm">{ENCHANT_LINE}</span>
                    {p.split(ENCHANT_LINE)[1]}
                  </>
                ) : (
                  p
                )}
              </p>
            ))}
          </SpotCard>
        </section>

        {/* Journey: a sticky route on the left, the stops on the right */}
        <section className="mt-section">
          <Reveal>
            <div className={`${TILE} mb-16 md:mb-24`}>
              <p className={LABEL}>What we added, day by day</p>
              <DayTimeline days={DAYS} threads={THREADS} />
            </div>
          </Reveal>
          <div className="md:grid md:grid-cols-[minmax(0,5fr)_minmax(0,7fr)] md:gap-16">
            <div className="md:sticky md:top-28 md:self-start">
              <Reveal>
                <p className={LABEL}>The journey, day by day</p>
              </Reveal>
              <Reveal>
                <p className={`${BODY} mt-6`}>{c.bridge}</p>
              </Reveal>
              <div className="mt-8">
                <RouteNav stops={c.journey} />
              </div>
            </div>

            <div className="mt-16 rounded-3xl bg-[#03263D]/70 p-6 backdrop-blur-sm md:mt-0 md:p-10">
              {c.journey.map((stop, i) => (
                <article key={stop.days} id={`stop-${i}`} className="scroll-mt-44 border-t border-white/10 py-14 first:pt-12">
                  <p className="font-mono text-[13px] uppercase tracking-[0.2em] text-[#C9A46A]">{stop.days}</p>
                  <Reveal>
                    <h3 className="mt-3 font-sans text-5xl font-extrabold uppercase leading-[0.95] tracking-tight md:text-7xl">{stop.place}</h3>
                  </Reveal>
                  {stop.paragraphs.map((p) => {
                    const text = typeof p === "string" ? p : p.text;
                    const emphasis = typeof p !== "string" && p.emphasis;
                    return (
                      <Reveal key={text}>
                        {emphasis ? (
                          <p className="mt-10 border-l-2 border-[#C9A46A] pl-6 font-serif text-2xl font-light leading-snug tracking-tight text-[#F3FBFC] text-left md:text-justify hyphens-auto md:text-3xl">{text}</p>
                        ) : (
                          <p className={`${BODY} mt-6`}>{text}</p>
                        )}
                      </Reveal>
                    );
                  })}
                  {stop.images && (
                    <div className="mt-10 grid gap-4 md:grid-cols-2">
                      {stop.images.map((img) => (
                        <Reveal key={img.src}>
                          <Figure {...img} />
                        </Reveal>
                      ))}
                    </div>
                  )}
                  {stop.threads &&
                    stop.threads.map((thread) => (
                      <SpotCard key={thread.label} className={`${TILE} mt-6`}>
                        <p className={LABEL}>{thread.label}</p>
                        {thread.paragraphs.map((p) => (
                          <p key={p} className={`${BODY} mt-6`}>{p}</p>
                        ))}
                      </SpotCard>
                    ))}
                  {stop.close && (
                    <Reveal>
                      <p className="mt-10 border-l-2 border-[#C9A46A] pl-6 font-serif text-2xl font-light leading-snug tracking-tight text-[#F3FBFC] text-left md:text-justify hyphens-auto md:text-3xl">{stop.close}</p>
                    </Reveal>
                  )}
                </article>
              ))}
            </div>
          </div>
        </section>

        {/* Whole-trip threads */}
        <section id="whole-trip" className="mt-section scroll-mt-28 grid gap-4 md:grid-cols-2">
          {c.throughout.map((thread) => (
            <Reveal key={thread.label}>
              <SpotCard className={`${TILE} h-full`}>
                <p className={LABEL}>{thread.label}</p>
                {thread.paragraphs.map((p) => (
                  <p key={p} className={`${BODY} mt-6`}>{p}</p>
                ))}
              </SpotCard>
            </Reveal>
          ))}
        </section>

        {/* Trade-off */}
        <section className="mt-section">
          <SpotCard className={`${TILE} md:p-14`}>
            <p className="font-sans text-2xl leading-snug text-fg text-left md:text-justify hyphens-auto md:text-4xl">{c.tradeOff}</p>
          </SpotCard>
        </section>

        {/* Thesis, lighting up word by word */}
        <section className="mt-section pb-section">
          <ScrollWords
            text={c.thesis}
            className="font-sans text-5xl font-extrabold uppercase leading-[0.95] tracking-tight text-left sm:text-left md:text-justify hyphens-auto md:text-8xl"
          />
        </section>
      </Container>
      </SeaBackdrop>

      <BackPrompt />
    </main>
  );
}
