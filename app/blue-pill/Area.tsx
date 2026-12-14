"use client";

import { useRef, type ReactNode } from "react";
import { motion, useReducedMotion, useScroll, useSpring, useTransform } from "framer-motion";

// One area of work as a full-screen spread. On desktop it pins while you scroll: the block wipes in,
// the outlined numeral and title move at different speeds, and the photos rise past the title.
// On phones and for reduced motion it is a plain, unpinned section, so nothing is clipped.
export default function Area({
  id,
  index,
  total,
  title,
  kicker,
  bg,
  fg,
  accent,
  quote,
  children,
  media,
  pinned = true,
  titleSize = "text-[clamp(4rem,15vw,15rem)]",
  showIndex = true,
  showCount = true,
  mediaAlign = "end",
  titleClass = "font-serif font-light italic",
  bodyClass = "opacity-80",
  iris = false,
  mediaFull = false,
  revealAtTop = false,
  riseIn = false,
  bleedUp = false,
}: {
  id: string;
  index: number;
  total: number;
  title: string;
  kicker?: string;
  bg: string;
  fg: string;
  accent: string;
  quote?: string;
  children?: ReactNode;
  media: ReactNode;
  pinned?: boolean;
  titleSize?: string;
  showIndex?: boolean;
  showCount?: boolean;
  mediaAlign?: "start" | "end";
  titleClass?: string;
  bodyClass?: string;
  iris?: boolean;
  mediaFull?: boolean;
  revealAtTop?: boolean;
  // Sections that rise into place as they enter, the way the homepage sections do: no overlay, no colour blend.
  riseIn?: boolean;
  // The section's colour bleeds up from its top edge over the section above, revealing it.
  bleedUp?: boolean;
}) {
  const ref = useRef<HTMLElement>(null);
  const reduce = useReducedMotion();
  // revealAtTop sections open only once their top clears the fixed nav, so the previous section never shows through and the header is never hidden under the nav.
  const { scrollYProgress } = useScroll({ target: ref, offset: bleedUp ? ["start end", "start start"] : riseIn ? ["start end", "start 0.3"] : revealAtTop ? ["start 130px", "end start"] : ["start end", "end start"] });
  const riseY = useTransform(scrollYProgress, [0, 0.35], [90, 0]);
  // A spring eases the bleed so it glides in rather than tracking every scroll tick.
  const bleedSpring = useSpring(scrollYProgress, { stiffness: 90, damping: 26, restDelta: 0.0005 });
  const bleedClip = useTransform(bleedSpring, [0, 1], ["inset(100% 0% 0% 0%)", "inset(0% 0% 0% 0%)"]);

  const wipe = useTransform(scrollYProgress, [0, 0.35], ["inset(0% 0% 100% 0%)", "inset(0% 0% 0% 0%)"]);
  const numeralX = useTransform(scrollYProgress, [0.2, 1], ["6%", "-10%"]);
  // Iris: the new section opens outward from the centre, like the keyhole in the intro.
  // The iris opens from the top-left, where the title and first lines sit, so the header is the first thing revealed.
  const irisClip = useTransform(scrollYProgress, [0, 0.3], ["circle(0% at 15% 25%)", "circle(150% at 15% 25%)"]);
  // Iris sections: the content is cream on a cream page until the navy opens, so it fades in with the iris.
  const contentOpacity = useTransform(scrollYProgress, [0, 0.12], [0, 1]);
  const titleX = useTransform(scrollYProgress, [0.2, 1], ["-4%", "6%"]);
  const mediaY = useTransform(scrollYProgress, [0, 1], [70, -70]);

  return (
    <section id={id} ref={ref} className={pinned ? "relative md:h-[170vh]" : "relative"}>
      {bleedUp && !reduce && (
        <motion.div aria-hidden="true" className="pointer-events-none absolute inset-x-0 bottom-full z-0 h-screen" style={{ background: bg, clipPath: bleedClip }} />
      )}
      <div className={`relative min-h-screen overflow-hidden ${pinned ? "md:sticky md:top-0 md:h-screen" : ""}`}>
        <motion.div
          className="absolute inset-0"
          style={{ background: bg, clipPath: reduce || riseIn ? undefined : iris ? irisClip : !pinned ? undefined : wipe }}
        />

        <motion.div className={`relative flex min-h-screen flex-col gap-10 px-6 py-24 sm:px-12 md:py-20 ${pinned ? "md:h-full" : ""}`} style={{ color: fg, opacity: (iris || riseIn) && !reduce ? contentOpacity : 1, y: riseIn && !reduce ? riseY : 0 }}>
          <div className="flex items-baseline justify-between font-sans text-[11px] uppercase tracking-[0.22em]">
            <span className="font-medium opacity-70">{kicker}</span>
            {showIndex && showCount && (
              <span className="font-medium opacity-70">
                {String(index + 1).padStart(2, "0")} — {String(total).padStart(2, "0")}
              </span>
            )}
          </div>

          <div className="relative flex items-center">
            {showIndex && (
            <div aria-hidden="true" className="pointer-events-none absolute inset-0 hidden overflow-hidden md:block">
              <motion.span
                style={{ x: reduce ? "0%" : numeralX, color: "transparent", WebkitTextStroke: `1.5px ${accent}` }}
                className="absolute left-0 top-1/2 -translate-y-1/2 select-none font-sans text-[clamp(14rem,40vw,38rem)] font-black leading-none"
              >
                {String(index + 1).padStart(2, "0")}
              </motion.span>
            </div>
            )}
            <motion.h2
              style={{ x: reduce || !pinned ? "0%" : titleX }}
              className={`relative z-10 ${titleClass} ${titleSize} leading-[0.86] tracking-[-0.02em]`}
            >
              {title}
            </motion.h2>
          </div>

          <div className={mediaFull ? "grid grid-cols-1 gap-10" : `grid grid-cols-1 gap-10 md:grid-cols-[1fr_1.2fr] md:gap-14 ${mediaAlign === "start" ? "items-start" : "items-end"}`}>
            <div className="min-w-0 max-w-sm">
              <span className="mb-5 block h-px w-16" style={{ background: accent }} />
              {quote && <p className="font-serif text-2xl italic leading-snug md:text-3xl">{quote}</p>}
              <div className={`mt-6 font-sans text-base leading-relaxed ${bodyClass}`}>{children}</div>
            </div>
            <motion.div style={{ y: reduce || mediaFull ? 0 : mediaY }} className={`relative z-0 min-w-0 ${mediaFull ? "" : mediaAlign === "start" ? "order-first md:order-none" : "md:-mt-[9vh]"}`}>
              {media}
            </motion.div>
          </div>
        </motion.div>
      </div>
    </section>
  );
}
