"use client";

import Image from "next/image";
import Link from "next/link";
import { useState } from "react";
import { motion, type MotionValue, useMotionValueEvent, useTransform } from "framer-motion";
import type { Concept } from "@/lib/collections/concepts";

// Same card size as the selected-work drum, so the centred card is identical at the join.
const CARD_H = "min(70vh, calc(84vh - 136px))";
const CARD_W = `min(42vw, calc(${CARD_H} * 0.565))`;

// Accordion: the active panel is wide, its neighbours are thin strips at the edges, the rest sit off-screen.
const WIDE = 0.62;
const SLIM = 0.19;
const CREAM = "#F3EDE0";

const clamp01 = (t: number) => Math.min(Math.max(t, 0), 1);
const step = (h: number, a: number, b: number) => clamp01((h - a) / (b - a));
const pad = (i: number) => String(i + 1).padStart(2, "0");
// A CSS value that moves from `a` to `b` as t goes 0 to 1.
const lerpCss = (a: string, b: string, t: number) => `calc(${a} + (${b} - ${a}) * ${t.toFixed(4)})`;

// Left edge and width of a panel, as fractions of the stage, for distance d from the active position.
function panelBox(d: number) {
  const a = Math.abs(d);
  const width = SLIM + (WIDE - SLIM) * Math.max(0, 1 - a);
  let left: number;
  if (d <= 0) left = SLIM * (1 + d);
  else if (d <= 1) left = SLIM + d * WIDE;
  else left = SLIM + WIDE + (d - 1) * SLIM;
  return { left, width };
}

type Project = { client: string; label: string; title: string; image: string | null };

// The copy and title of a concept. Used both inside the active panel and inside the card that becomes it.
// The homepage panel uses the client's brand palette when it has one; the concept page keeps tone.
function panelTone(c: Concept) {
  return c.brand ?? c.tone;
}

function PanelContent({ c }: { c: Concept }) {
  return (
    <div className="absolute inset-0 flex flex-col justify-start gap-8 p-6 sm:p-10">
      <div className="max-w-[34rem]">
        <p className="font-mono text-[11px] uppercase tracking-[0.14em] opacity-80">{c.label}</p>
        {!c.nameInArtwork && (
          <p className="mt-3 font-serif text-[clamp(28px,5vw,72px)] font-light leading-[1]" style={{ color: panelTone(c).accent, textWrap: "balance" }}>
            {c.client}
          </p>
        )}
        <p className="mt-5 font-serif text-[clamp(20px,2.4vw,32px)] font-light leading-[1.2]">“{c.quote}”</p>
        <p className="mt-4 font-mono text-[11px] uppercase tracking-[0.14em] opacity-80">{c.discipline}</p>
        <p className="mt-2 font-serif text-[clamp(15px,1.4vw,18px)] font-light leading-snug opacity-90">{c.answer}</p>
      </div>
      {/* The homepage panel shows the client logo full bleed: edge to edge across the panel, below the copy. Concept notes keep the mood board. */}
      {c.artwork ? (
        <div className={c.artworkInset ? "pointer-events-none absolute inset-x-[10%] bottom-[8%] top-[50%]" : "pointer-events-none absolute inset-x-0 bottom-0 top-[54%]"}>
          <Image src={c.artwork} alt={`${c.client} key art`} fill sizes="(min-width: 1024px) 60vw, 100vw" className="object-contain" />
        </div>
      ) : c.logo ? (
        <div
          role="img"
          aria-label={`${c.client} logo`}
          className="pointer-events-none absolute inset-x-0 bottom-0 top-[40%] overflow-hidden"
          style={{
            backgroundColor: panelTone(c).accent,
            WebkitMaskImage: `url(${c.logo})`,
            maskImage: `url(${c.logo})`,
            WebkitMaskRepeat: "no-repeat",
            maskRepeat: "no-repeat",
            WebkitMaskPosition: "center",
            maskPosition: "center",
            // Bleed: the logo runs the full panel width. A square mark stays whole, fitted inside the area.
            WebkitMaskSize: c.logoFit === "contain" ? "contain" : "100% auto",
            maskSize: c.logoFit === "contain" ? "contain" : "100% auto",
          }}
        />
      ) : null}
    </div>
  );
}

// One concept panel. Its position and width follow `pos`; it is only shown once the Elle card has become it (`h`).
function AccordionPanel({ c, i, pos, h, active }: { c: Concept; i: number; pos: MotionValue<number>; h: MotionValue<number>; active: number }) {
  const left = useTransform(pos, (p) => `${panelBox(i - p).left * 100}%`);
  const width = useTransform(pos, (p) => `${panelBox(i - p).width * 100}%`);
  const dist = useTransform(pos, (p) => Math.abs(i - p));
  const slimOpacity = useTransform(dist, (d) => clamp01((d - 0.5) * 4));
  const contentOpacity = useTransform([dist, h], ([d, hv]: number[]) => clamp01(1 - d * 2) * (i === 0 ? step(hv, 0.9, 1) : 1));
  const panelOpacity = useTransform(h, (hv) => (i === 0 ? step(hv, 0.99, 1) : step(hv, 0.6, 1)));
  const clickable = useTransform(h, (hv) => (i === active && hv >= 0.99 ? "auto" : "none"));
  return (
    <motion.div
      className="pointer-events-none absolute bottom-0 top-0 overflow-hidden"
      style={{ left, width, opacity: panelOpacity, background: panelTone(c).bg, color: panelTone(c).fg }}
    >
      {/* Slim panels show the client name vertically. */}
      <motion.span
        className="absolute left-1/2 top-1/2 -translate-x-1/2 -translate-y-1/2 rotate-180 font-serif text-[clamp(18px,2vw,28px)] font-light [writing-mode:vertical-rl]"
        style={{ opacity: slimOpacity, color: panelTone(c).accent }}
      >
        {c.client}
      </motion.span>
      <motion.div className="absolute inset-0" style={{ opacity: contentOpacity, pointerEvents: clickable }}>
        {/* Only the panel in front is clickable, and only once the concepts are on screen. Otherwise it would catch clicks meant for the selected-work cards. */}
        <Link
          href={`/concepts/${c.slug}`}
          aria-label={`Read the ${c.client} concept note`}
          tabIndex={i === active ? 0 : -1}
          className="absolute inset-0 block cursor-pointer"
        >
          <PanelContent c={c} />
        </Link>
      </motion.div>
    </motion.div>
  );
}

// The Concepts stage. The Pritam drum card is the shared card: it grows from the centre into the first
// concept panel, and then the accordion takes over as the concepts scroll past.
export default function ConceptHandoff({
  h,
  pos,
  project,
  concepts,
}: {
  h: MotionValue<number>;
  pos: MotionValue<number>;
  project: Project;
  concepts: Concept[];
}) {
  const [active, setActive] = useState(0);
  const n = concepts.length;
  useMotionValueEvent(pos, "change", (p) => setActive(Math.round(p)));

  // Shared card geometry: centred at the drum's card size at the join, and the first panel's box once settled.
  const startLeft = `calc(50% - ${CARD_W} / 2)`;
  const startTop = `calc(50% - ${CARD_H} / 2)`;
  const endLeft = `${panelBox(0).left * 100}%`;
  const endWidth = `${panelBox(0).width * 100}%`;
  const left = useTransform(h, (t) => lerpCss(startLeft, endLeft, t));
  const top = useTransform(h, (t) => lerpCss(startTop, "0px", t));
  const width = useTransform(h, (t) => lerpCss(CARD_W, endWidth, t));
  const height = useTransform(h, (t) => lerpCss(CARD_H, "100%", t));
  const bg = useTransform(h, [0, 1], [CREAM, panelTone(concepts[0]).bg]);
  // Hidden until the handoff begins, so no card shows over the selected-work headline; gone once the concept has taken over.
  const sharedOpacity = useTransform(h, (t) => (t >= 1 ? 0 : clamp01(t / 0.05)));
  // Pritam's copy hands over to Elle's copy while the card is still moving, so the card is never blank.
  const projectOpacity = useTransform(h, (t) => 1 - step(t, 0.05, 0.2));
  const contentOpacity = useTransform(h, (t) => step(t, 0.12, 0.4));

  return (
    <>
      {/* Anchor for /#concepts: the links from concept notes and the case pages scroll here. */}
      <span id="concepts" aria-hidden="true" className="pointer-events-none absolute left-0 top-0 h-px w-px" />
      <motion.div
        className="pointer-events-none absolute left-6 top-[72px] sm:top-[calc(96px+4vh)] z-30 font-mono text-[11px] tracking-[0.2em] text-[#F3EDE0]/70 sm:left-12"
        style={{ opacity: useTransform(h, (t) => step(t, 0.9, 1)) }}
      >
        {pad(active)} / {pad(n - 1)}
      </motion.div>
      <motion.h2
        className="pointer-events-none absolute bottom-[3vh] left-6 z-30 font-sans text-[11px] font-normal uppercase tracking-[0.16em] text-[#F3EDE0] sm:left-12"
        style={{ opacity: useTransform(h, (t) => step(t, 0.9, 1)) }}
      >
        Selected Concepts
        <span className="mt-2 block">Creative director</span>
      </motion.h2>

      {/* The box the drum's card sits in. The accordion panels and the shared card both live here. */}
      <div className="pointer-events-none absolute inset-x-0 bottom-[12vh] top-[96px] z-20 overflow-hidden">
        {concepts.map((c, i) => (
          <AccordionPanel key={c.slug} c={c} i={i} pos={pos} h={h} active={active} />
        ))}

        <motion.div
          aria-hidden="true"
          className="absolute overflow-hidden rounded-[18px] shadow-[0_30px_60px_rgba(0,0,0,0.5)]"
          style={{ left, top, width, height, opacity: sharedOpacity, background: bg }}
        >
          {/* Pritam: the drum card, unchanged, fading out as it becomes the concept. */}
          <motion.div className="absolute inset-0 flex flex-col p-3" style={{ opacity: projectOpacity }}>
            {project.image ? (
              <div className="relative h-[72%] w-full overflow-hidden" style={{ borderRadius: "14px" }}>
                <Image src={project.image} alt="" fill quality={90} sizes="(min-width: 768px) 1600px, 100vw" className="object-cover" />
              </div>
            ) : null}
            <span className="mt-3 font-sans text-[11px] uppercase tracking-[0.12em] text-[#1A1A1A] sm:text-[12px]">{project.client}</span>
            <span className="mt-1 font-sans text-[11px] uppercase tracking-[0.12em] text-[#5F5C55] sm:text-[12px]">{project.label}</span>
            <span className="mt-1 font-serif text-[15px] font-light leading-snug text-[#1A1A1A] sm:text-[13px]">{project.title}</span>
          </motion.div>

          {/* Elle: the first concept's copy, appearing as the card settles into its panel. */}
          <motion.div className="absolute inset-0" style={{ opacity: contentOpacity, color: panelTone(concepts[0]).fg }}>
            <PanelContent c={concepts[0]} />
          </motion.div>
        </motion.div>
      </div>
    </>
  );
}
