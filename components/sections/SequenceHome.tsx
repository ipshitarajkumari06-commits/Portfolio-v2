"use client";

import { useEffect, useRef, useState } from "react";
import { motion, MotionValue, motionValue, useMotionValue, useMotionValueEvent, useReducedMotion, useScroll, useTransform } from "framer-motion";
import { intro } from "@/lib/content";
import Link from "next/link";

const WINE = "#6B1E2E";
const CREAM = "#F3EDE0";
const QUESTION = "How do I strategise creatively?";

const LINES = intro.body;

const TOTAL = LINES.join("").length;
const noProgress = motionValue(0);

function Name() {
  return (
    <div className="absolute left-6 right-6 top-[10vh] z-20 sm:left-12 sm:right-12 sm:top-[12vh]">
      <h1 className="font-sans text-[clamp(3.5rem,min(11vw,17vh),11rem)] font-bold leading-[0.88] tracking-[-0.03em] text-white">
        Ipshita
        <br />
        Rajkumari
      </h1>
      <p className="relative z-10 mt-6 font-sans text-[12px] uppercase tracking-[0.18em] text-[#F3EDE0] sm:text-[13px]">
        <a
          href="/#selected-work"
          onClick={(e) => {
            // Land on the cards (the first card sits centred at 29% of the section), not on the section's intro.
            const el = document.getElementById("selected-work");
            if (!el) return;
            e.preventDefault();
            // Setting the hash fires hashchange, which skips the pill prompt and holds the cards in place.
            window.location.hash = "selected-work";
          }}
          className="group inline-flex items-center rounded-full px-3 py-1.5 -mx-3 -my-1.5 transition-colors duration-300 hover:bg-[#E0474C]/25"
        >
          <span aria-hidden className="mr-2 inline-block h-[6px] w-[6px] translate-y-[-1px] rounded-full motion-safe:animate-pulse transition-transform duration-300 group-hover:scale-150" style={{ background: "#E0474C" }} />Events, brands, stories
        </a>
        {" and "}
        <Link href="/blue-pill#ai-work" className="group inline-flex items-center rounded-full px-3 py-1.5 -mx-3 -my-1.5 transition-colors duration-300 hover:bg-[#5CE1E6]/20"><span aria-hidden className="mr-2 inline-block h-[6px] w-[6px] translate-y-[-1px] rounded-full motion-safe:animate-pulse transition-transform duration-300 group-hover:scale-150" style={{ background: "#5CE1E6" }} />AI</Link>.
      </p>
    </div>
  );
}

// The wine tint is a colour blend on every width, so phones match desktop exactly.
function Silhouette({ progress }: { progress?: MotionValue<number> }) {
  const litOpacity = useTransform(progress ?? noProgress, [0.7, 0.85], [0, 1], { clamp: true });
  const litTint = useTransform(litOpacity, [0, 1], [0, 0.6]);
  return (
    <div className="pointer-events-none absolute inset-0 z-0">
      {/* eslint-disable-next-line @next/next/no-img-element */}
      <img src="/images/personal/silhouette-hd.jpg" alt="" className="absolute inset-0 h-full w-full object-cover object-[50%_27%]" />
      <div className="absolute inset-0 bg-[#6B1E2E] opacity-60 mix-blend-color" />
      <motion.img
        src="/images/personal/light-profile-hd.jpg"
        alt=""
        className="absolute inset-0 h-full w-full object-cover object-[50%_27%]"
        style={{ opacity: progress ? litOpacity : 1 }}
      />
      <motion.div className="absolute inset-0 bg-[#6B1E2E] mix-blend-color" style={{ opacity: progress ? litTint : 0.6 }} />
    </div>
  );
}

export default function SequenceHome() {
  const ref = useRef<HTMLDivElement>(null);
  const reduced = useReducedMotion();
  const { scrollYProgress } = useScroll({ target: ref, offset: ["start start", "end end"] });
  const [typed, setTyped] = useState(0);

  useMotionValueEvent(scrollYProgress, "change", (p) => {
    setTyped(Math.floor(Math.min(p / 0.72, 1) * TOTAL));
  });

  // Once the whole text is typed and scrolling has stopped for a moment, pause and then scroll on to the next section.
  // Only once per visit. A key press or a scroll that's still going restarts the pause.
  const autoScrolled = useRef(false);
  useEffect(() => {
    if (reduced || typed < TOTAL || autoScrolled.current) return;
    const el = ref.current;
    if (!el) return;
    let timer = 0;
    const cleanup = () => {
      window.clearTimeout(timer);
      window.removeEventListener("scroll", arm);
      window.removeEventListener("keydown", cancel);
    };
    const cancel = () => window.clearTimeout(timer);
    function arm() {
      window.clearTimeout(timer);
      timer = window.setTimeout(() => {
        autoScrolled.current = true;
        cleanup();
        const top = el!.getBoundingClientRect().top + window.scrollY + el!.offsetHeight;
        // Only move on if the reader is still in this section. Never pull them back up.
        if (window.scrollY < top - 4) window.scrollTo({ top, behavior: "smooth" });
      }, 1800);
    }
    arm();
    window.addEventListener("scroll", arm, { passive: true });
    window.addEventListener("keydown", cancel);
    return cleanup;
  }, [typed, reduced]);

  // The band stays solid while the lines type. It only starts to clear once the last line has finished.
  const typingDone = useMotionValue(0);
  useEffect(() => { typingDone.set(typed >= TOTAL ? 1 : 0); }, [typed, typingDone]);
  const clearOpacity = useTransform([scrollYProgress, typingDone], ([p, d]: number[]) => (d ? 1 - Math.min(Math.max((p - 0.62) / 0.14, 0), 1) : 1));

  let remaining = typed;
  const shown = LINES.map((line) => {
    const n = Math.max(0, Math.min(line.length, remaining));
    remaining -= line.length;
    return line.slice(0, n);
  });

  if (reduced) {
    return (
      <section className="relative min-h-screen overflow-hidden" style={{ background: WINE }}>
        <Silhouette />
        <Name />
        <div className="absolute inset-x-0 top-[42vh] sm:top-[58vh] z-10 px-6 sm:px-12" style={{ background: CREAM, color: "#1A1A1A" }}>
          <div className="mx-auto max-w-[1100px] py-6 text-center sm:py-12">
            <h2 className="font-serif text-[clamp(2rem,4.5vw,4rem)] font-light leading-[1.05]">{QUESTION}</h2>
            <div className="mt-6 font-serif text-[clamp(1.25rem,2.2vw,2rem)] font-light leading-snug">
              {LINES.map((line) => (
                <p key={line} className="mt-4 first:mt-0">
                  {line}
                </p>
              ))}
            </div>
          </div>
        </div>
      </section>
    );
  }

  return (
    <div ref={ref} className="relative h-[200vh]" style={{ background: WINE }}>
      <div className="sticky top-0 h-screen overflow-hidden">
        <Silhouette progress={scrollYProgress} />
        <Name />

        <motion.div
          className="absolute inset-x-0 top-[42vh] sm:top-[58vh] z-10 px-6 sm:px-12"
          style={{ background: CREAM, color: "#1A1A1A", opacity: clearOpacity }}
        >
          <div className="mx-auto max-w-[1100px] py-6 text-center sm:py-12" aria-hidden="true">
            <h2 className="font-serif text-[clamp(2rem,4.5vw,4rem)] font-light leading-[1.05]">{QUESTION}</h2>
            <div className="mt-6 font-serif text-[clamp(1.25rem,2.2vw,2rem)] font-light leading-snug">
              {shown.map((t, i) => (
                <p key={i} className="mt-4 first:mt-0">
                  {t}
                  {t.length < LINES[i].length && t.length > 0 && (
                    <span className="ml-1 inline-block h-[0.9em] w-[2px] bg-[#1A1A1A] align-middle" />
                  )}
                </p>
              ))}
            </div>
          </div>
          <div className="sr-only">
            <h2>{intro.kicker}</h2>
            {LINES.map((line) => (
              <p key={line}>{line}</p>
            ))}
          </div>
        </motion.div>
      </div>
    </div>
  );
}
