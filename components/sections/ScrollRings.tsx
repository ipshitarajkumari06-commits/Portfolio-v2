"use client";

import Image from "next/image";
import Link from "next/link";
import { useRouter } from "next/navigation";
import { useEffect, useLayoutEffect, useRef, useState, type ReactNode } from "react";
import {
  useSpring,
  motion,
  MotionValue,
  useInView,
  useMotionValue,
  useMotionValueEvent,
  useReducedMotion,
  useScroll,
  useTransform,
} from "framer-motion";
import { hero } from "@/lib/content";
import OrbPrompt, { PillChoice } from "@/components/sections/OrbPrompt";
import NeuronOrb from "@/components/sections/NeuronOrb";
import { CHANNELS, type Channel } from "@/components/collections/PlatformMarks";
import ConceptHandoff from "@/components/sections/ConceptHandoff";
import { concepts } from "@/lib/collections/concepts";

const WINE = "#6B1E2E";
// The section is the drum (460vh, up to the first card landing), then the two-round card glide (TRAVEL_VH),
// then a 100vh handoff where the card lands on the first concept, then one 1vh scroll step per further concept.
// DRUM_SHARE maps scroll to drum progress (1 = 460vh), so the orb sequence keeps its original timing.
const CONCEPT_COUNT = concepts.length;
const DRUM_VH = 4.6;
// Progress at which the circle has resolved and the first card (BMW) is centred.
// The gallery travels from here to the end, so the first card holds focus first.
const FOCUS_HOLD = 0.76;
// Scroll given to the two-round glide, from the first card landing. Long enough that each card can be seen and picked.
const TRAVEL_VH = 2.5;
// Where the glide ends and the concept handoff begins, in screens of scroll.
const GLIDE_END_VH = FOCUS_HOLD * DRUM_VH + TRAVEL_VH;
const TOTAL_VH = GLIDE_END_VH + 1 + CONCEPT_COUNT;
const SPAN_VH = TOTAL_VH - 1;
const DRUM_SHARE = DRUM_VH / SPAN_VH;
// The orb holds at this drum progress (its prompt fully shown) until a reader picks a pill.
const ORB_HOLD = 0.5;
const clampUnit = (t: number) => Math.min(Math.max(t, 0), 1);
// One easing curve for every stage of the sequence: the dot, the rings and the fill.
const easeInOut = (t: number) => {
  const c = Math.min(Math.max(t, 0), 1);
  return c < 0.5 ? 4 * c * c * c : 1 - Math.pow(-2 * c + 2, 3) / 2;
};
// Fill scale, sized so the disc still covers the stage now that it rests at the innermost ring's size (32%, not 44%).
const DISK_FILL = 16.5;
const PROJECTS: { client: string; label: string; title: string; href: string; image: string | null; channels?: Channel[]; lead?: boolean }[] = [
  { client: "JioHotstar", label: "Narrative", title: "How do you build anticipation for a story without giving the story away?", href: "/explorations/pritam-pedro", image: "/images/pritam-pedro/series-poster.jpg", lead: true },
  { client: "Collins Aerospace", label: "Event", title: "How do you unveil a building and host a supplier base in one event?", href: "/explorations/collins-aerospace", image: "/images/collins-aerospace/aircraft-timeline.jpg", lead: true },
  { client: "Tata Motors", label: "Brand", title: "How does one name reach every generation?", href: "/explorations/tata-one-world", image: "/images/tata-one-world/fire-key-visual.webp", lead: true },
  { client: "Microsoft", label: "Event", title: "How do you make a once-a-year event work across three cities, and matter on the days between editions?", href: "/explorations/mcaps-start", image: "/images/mcaps-start/title-hero-card-v2.jpg" },
  { client: "Tata Motors", label: "Narrative", title: "What makes this Tata Motors?", href: "/explorations/hum-ai-n", image: "/images/tata/ep03-still.jpg", channels: CHANNELS },
  { client: "International Airports", label: "Experience", title: "How does an experience hold attention that architecture has already won?", href: "/explorations/airports", image: "/images/airports/ghy-ceiling.png" },
  { client: "Tata AIG", label: "Experience", title: "How do you make eight days of travel feel like one story?", href: "/explorations/tata-aig-canada", image: "/images/tata-aig-canada/hero-backdrop.webp" },
  { client: "BMW", label: "Brand", title: "What survives when a brand changes medium?", href: "/explorations/bmw-art-fair", image: "/images/bmw/lounge-interior.jpg" },
];

function polar(angle: number, r: number) {
  const rad = (angle * Math.PI) / 180;
  return { x: 50 + r * Math.cos(rad), y: 50 + r * Math.sin(rad) };
}


const N = PROJECTS.length;
// Card size is locked to one shape on every screen: 70vh tall, and as wide as 39.5vh (a 0.565 width-to-height ratio),
// but never wider than 42vw, so narrow screens keep the phone proportions. Spacing is 4vw between cards.
// Card height is 70vh, but on short screens it shrinks so the top clears the fixed header (96px)
// and the bottom clears the "Selected work" label. The width follows the height (0.565 ratio).
const CARD_H = "min(70vh, calc(84vh - 136px))";
const CARD_W_VH = 39.5;
const CARD_W_VW = 42;
const GAP_VW = 4;
// Each card is this many degrees further round the drum than its neighbour.
const ARC_DEG = 40;

// Maps scroll progress to a card position. Holds at 0 until FOCUS_HOLD, then glides card to card over two rounds.
// Each card rests for REST of its step, then the ring glides to the next with a smootherstep ease,
// which has no sudden start or stop, so the movement reads as smooth.
const REST = 0.5;
const LAPS = 2;
function glide(u: number) {
  return u * u * u * (u * (u * 6 - 15) + 10);
}
// The glide's length in drum-progress units: the glide runs from the first card landing for TRAVEL_VH of scroll.
const TRAVEL_SPAN = TRAVEL_VH / DRUM_VH;
// The glide makes two rounds, then stops on the card the reader came from (finalIdx, 0 by default).
function travelPos(p: number, finalIdx: number) {
  const steps = N * LAPS + finalIdx;
  const t = Math.min(Math.max((p - FOCUS_HOLD) / TRAVEL_SPAN, 0), 1);
  const s = Math.min(t * steps, steps - 1e-9);
  const k = Math.floor(s);
  const u = Math.max((s - k - REST) / (1 - REST), 0);
  return k + glide(u);
}

// Distance from a card to the centre, wrapped onto the ring so the sequence
// runs first to last and then back to the first, with no gap or jump.
function ringOffset(p: number, index: number, finalIdx: number) {
  const d = travelPos(p, finalIdx) - index;
  return d - N * Math.round(d / N);
}



function Card({
  project,
  index,
  progress,
  radius,
  finalIdx,
}: {
  project: (typeof PROJECTS)[number];
  index: number;
  progress: MotionValue<number>;
  radius: MotionValue<number>;
  finalIdx: MotionValue<number>;
}) {
  // The cards sit on a drum (a circle seen from the front, as in the reference pin): each card's angle
  // comes from its place in the ring, so the centre card faces the viewer and the others turn away and recede.
  const angle = (p: number) => (ringOffset(p, index, finalIdx.get()) * ARC_DEG * Math.PI) / 180;
  const signed = useTransform(progress, (p) => Math.max(-1.5, Math.min(1.5, ringOffset(p, index, finalIdx.get()))));
  const dist = useTransform(signed, (v) => Math.abs(v));
  const x = useTransform([progress, radius], ([p, r]: number[]) => r * Math.sin(angle(p)));
  const z = useTransform([progress, radius], ([p, r]: number[]) => r * (Math.cos(angle(p)) - 1));
  const rotateY = useTransform(progress, (p) => -ringOffset(p, index, finalIdx.get()) * ARC_DEG);
  const shadow = useTransform(dist, (d) => `0 ${Math.round(30 - 14 * Math.min(d, 1))}px ${Math.round(60 - 20 * Math.min(d, 1))}px rgba(0,0,0,${(0.5 - 0.25 * Math.min(d, 1)).toFixed(2)})`);
  // Neighbours shrink and dim more, so the focused card reads first (as in the streaming-bar pin).
  const scale = useTransform(dist, (d) => 1 - 0.22 * Math.min(d, 1));
  const glow = useTransform(dist, (d) => 1 - Math.min(d, 1));
  const arch = useTransform(dist, (d) => `${-9 * (1 - Math.min(d, 1) ** 2)}vh`);
  // Cards further round the drum than the visible arc fade out, so none show through from the back.
  const opacity = useTransform(progress, (p) => {
    const raw = Math.abs(ringOffset(p, index, finalIdx.get()));
    const base = 1 - 0.6 * Math.min(raw, 1);
    const fade = Math.min(1, Math.max(0, (2.6 - raw) / 0.6));
    return base * fade;
  });
  const [visible, setVisible] = useState(false);
  useMotionValueEvent(progress, "change", (p) => {
    requestAnimationFrame(() => setVisible(p > 0.76));
  });
  return (
    <div className="pointer-events-none absolute inset-0 flex items-center justify-center">
    <motion.div
      data-card={index}
      className="pointer-events-auto isolate relative flex shrink-0 flex-col items-center"
      style={{ width: `min(${CARD_W_VW}vw, calc(${CARD_H} * 0.565))`, x, scale, opacity, y: arch, rotateY, z, transformStyle: "preserve-3d" }}
    >
      <span className="mb-2 font-sans text-[10px] uppercase tracking-[0.16em] text-[#F3EDE0]">{String((index % N) + 1).padStart(2, "0")}</span>
      <div className="h-[4vh] w-px bg-[#F3EDE0]/60" />
      {/* A soft red glow behind the focused card, as in the streaming-bar pin. */}
      {/* Clipped to the card, so the blur never spills past its edges. */}
      <motion.div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 -z-10 overflow-hidden rounded-[18px]"
        style={{ opacity: glow }}
      >
        <div className="absolute inset-0 bg-[radial-gradient(circle,rgba(224,51,79,0.45),transparent_70%)] blur-2xl" />
      </motion.div>
      <motion.div className="w-full" style={{ boxShadow: shadow, borderRadius: "18px" }}>
        {/* The gallery's click handler decides which card was clicked, so the link itself never navigates. */}
        <Link
          href={project.href}
          onClick={(e) => e.preventDefault()}
          tabIndex={visible ? 0 : -1}
          aria-hidden={!visible}
          className="group flex w-full flex-col bg-[#F3EDE0] p-3 outline-none transition-transform duration-500 hover:-translate-y-1 focus-visible:ring-2 focus-visible:ring-[#F3EDE0] focus-visible:ring-offset-4 focus-visible:ring-offset-[#6B1E2E]"
          style={{ borderRadius: "18px", height: CARD_H }}
        >
          {project.image ? (
            <div className="relative h-[72%] w-full overflow-hidden" style={{ borderRadius: "14px" }}>
              <Image src={project.image} alt="" fill unoptimized sizes="(min-width: 768px) 1600px, 100vw" className="object-cover" />
            </div>
          ) : (
            <div
              className="flex h-[72%] w-full flex-col items-center justify-center gap-6 bg-[#6B1E2E]"
              style={{ borderRadius: "14px" }}
            >
              {CHANNELS.filter((c) => c.name === "YouTube").map((c) => (
                <svg key={c.name} aria-hidden="true" width="112" height="112" viewBox="0 0 24 24">
                  {c.icon}
                </svg>
              ))}
              <span className="font-serif text-3xl font-light text-[#F3EDE0]">HUM.AI.N</span>
              <span className="font-sans text-[11px] uppercase tracking-[0.16em] text-[#F3EDE0]/80">Season One</span>
            </div>
          )}
          <span className="mt-3 font-sans text-[11px] uppercase tracking-[0.12em] text-[#1A1A1A] sm:text-[12px]">
            {project.client}
          </span>
          <span className="mt-1 font-sans text-[11px] uppercase tracking-[0.12em] text-[#5F5C55] sm:text-[12px]">{project.label}</span>
          <span className="mt-1 font-serif text-[15px] font-light leading-snug text-[#1A1A1A] sm:text-[13px]">{project.title}</span>
        </Link>
      </motion.div>
    </motion.div>
    </div>
  );
}

const easeOutCubic = (t: number) => 1 - Math.pow(1 - t, 3);

// Shockwave rings and a flash that leave the orb as the gallery opens. Sits above the wine field, under the gallery.
function Portal({ progress }: { progress: MotionValue<number> }) {
  const ring = (start: number, end: number) => {
    const t = useTransform(progress, (p) => Math.min(1, Math.max(0, (p - start) / (end - start))));
    const scale = useTransform(t, (v) => 0.12 + easeOutCubic(v) * 1.1);
    const opacity = useTransform(t, (v) => Math.sin(Math.PI * v) * 0.9);
    return { scale, opacity };
  };
  const r1 = ring(0.74, 0.9);
  const r2 = ring(0.77, 0.93);
  const r3 = ring(0.8, 0.96);
  const flashT = useTransform(progress, (p) => Math.min(1, Math.max(0, (p - 0.76) / 0.1)));
  const flashScale = useTransform(flashT, (v) => 0.15 + easeOutCubic(v) * 1.2);
  const flashOpacity = useTransform(flashT, (v) => (v < 0.25 ? v / 0.25 : Math.max(0, 1 - (v - 0.25) / 0.75)));
  // Centred with `absolute inset-0 m-auto`, not translate classes: framer's scale style would overwrite a translate transform.
  const ringClass = "pointer-events-none absolute inset-0 m-auto aspect-square h-[200vmax] w-[200vmax] rounded-full border-[3px] border-[#F3EDE0] shadow-[0_0_18px_rgba(194,86,110,0.9),inset_0_0_18px_rgba(194,86,110,0.6)]";
  return (
    <div aria-hidden="true" className="pointer-events-none absolute inset-0">
      <motion.div className={ringClass} style={{ scale: r1.scale, opacity: r1.opacity }} />
      <motion.div className={`${ringClass} border-[#C2566E]`} style={{ scale: r2.scale, opacity: r2.opacity }} />
      <motion.div className={`${ringClass} border-[#8E2B40]`} style={{ scale: r3.scale, opacity: r3.opacity }} />
      <motion.div
        className="pointer-events-none absolute inset-0 m-auto aspect-square h-[90vmax] w-[90vmax] rounded-full bg-[radial-gradient(circle,#FFF8EC_0%,#F3EDE0_12%,rgba(194,86,110,0.75)_34%,transparent_68%)]"
        style={{ scale: flashScale, opacity: flashOpacity }}
      />
    </div>
  );
}

function Gallery({
  progress,
  finalIdx,
  onBringForward,
}: {
  progress: MotionValue<number>;
  finalIdx: MotionValue<number>;
  onBringForward: (index: number) => void;
}) {
  // Picks the card under the pointer by its drawn box, not by the browser's hit test (which can pick a card behind it).
  // The card nearest the pointer wins. The centred card opens its case; any other card is brought to the centre.
  const router = useRouter();
  const handleClick = (e: React.MouseEvent<HTMLDivElement>) => {
    const hits = Array.from(e.currentTarget.querySelectorAll<HTMLElement>("[data-card]"))
      .map((el) => ({ index: Number(el.dataset.card), r: el.getBoundingClientRect() }))
      .filter(({ r }) => e.clientX >= r.left && e.clientX <= r.right && e.clientY >= r.top && e.clientY <= r.bottom);
    if (hits.length === 0) return;
    e.preventDefault();
    hits.sort((a, b) => Math.abs(e.clientX - (a.r.left + a.r.width / 2)) - Math.abs(e.clientX - (b.r.left + b.r.width / 2)));
    const { index, r } = hits[0];
    const centred = Math.abs(r.left + r.width / 2 - window.innerWidth / 2) < r.width * 0.25;
    if (centred) router.push(PROJECTS[index].href);
    else onBringForward(index);
  };
  // Distance between neighbouring cards in px, kept in sync with the window size.
  const radius = useMotionValue(0);
  useLayoutEffect(() => {
    const measure = () => {
      // The drum's radius is set so the neighbouring card sits one card-width plus a gap away from the centre.
      const vw = window.innerWidth;
      const vh = window.innerHeight;
      const w = Math.min((CARD_W_VW / 100) * vw, (CARD_W_VH / 100) * vh);
      const gap = (GAP_VW / 100) * vw;
      radius.set((w + gap) / Math.sin((ARC_DEG * Math.PI) / 180));
    };
    measure();
    window.addEventListener("resize", measure);
    return () => window.removeEventListener("resize", measure);
  }, [radius]);
  const labelOpacity = useTransform(progress, [0.76, 0.84], [0, 1], { clamp: true });
  // Fades in as the wine disc finishes filling the stage (it completes at 0.76), so there is no blank wine stretch.
  // The gallery rises in once the circle has become the wine field: a short ease, with a small lift.
  // The gallery opens out of the centre like a portal: a circular reveal that grows from the orb's position.
  const galleryT = useTransform(progress, (p) => easeOutCubic(Math.min(1, Math.max(0, (p - 0.8) / 0.14))));
  const galleryClip = useTransform(galleryT, (t) => `circle(${(t * 95).toFixed(2)}vmax at 50% 50%)`);
  return (
    <motion.div className="absolute inset-0 flex flex-col items-center justify-center" style={{ clipPath: galleryClip }}>
      <motion.h2 className="absolute bottom-[8vh] left-6 font-sans text-[11px] font-normal uppercase tracking-[0.16em] text-[#F3EDE0] sm:left-12" style={{ opacity: labelOpacity }}>
        Selected work
        <span className="mt-1 block">Creative director</span>
        <span className="mt-3 block max-w-md normal-case tracking-normal text-[13px] leading-relaxed opacity-80 sm:text-[14px]">Won 10+ major pitches in under a year.</span>
      </motion.h2>
      <div className="absolute inset-x-0 bottom-[12vh] top-[96px]" style={{ perspective: 1200 }} onClickCapture={handleClick}>
        {PROJECTS.map((project, i) => (
          <Card key={project.href} project={project} index={i} progress={progress} radius={radius} finalIdx={finalIdx} />
        ))}
      </div>
    </motion.div>
  );
}

// Sums offsetTop up to an ancestor. Unlike getBoundingClientRect, it ignores transforms.
function offsetTopWithin(el: HTMLElement, ancestor: HTMLElement) {
  let y = 0;
  let node: HTMLElement | null = el;
  while (node && node !== ancestor) {
    y += node.offsetTop;
    node = node.offsetParent as HTMLElement | null;
  }
  return y;
}

function StaticRings() {
  return (
    <section className="bg-[#F3EDE0] px-6 py-24 text-[#1A1A1A] sm:px-12">
      <p className="font-serif text-4xl font-light leading-[1.05] md:text-6xl">{hero.line2A}</p>
      {/* Reduced motion: the orb and its prompt are shown still, with no animation. */}
      <div className="mt-16 flex flex-col items-center gap-6">
        <div aria-hidden="true" className="h-[min(40vw,220px)] w-[min(40vw,220px)] rounded-full bg-[radial-gradient(circle_at_35%_30%,#2a0e15,#000_72%)]" />
        <PillChoice onDark={false} />
      </div>
      <div className="mt-16 grid grid-cols-1 gap-10 md:grid-cols-3">
        {PROJECTS.map((project) => (
          <Link key={project.href} href={project.href} className="group block">
            {project.image ? (
              <div className="relative aspect-[4/3] w-full">
                <Image src={project.image} alt="" fill unoptimized sizes="(min-width: 768px) 1600px, 100vw" className="object-cover" />
              </div>
            ) : (
              <div className="aspect-[4/3] w-full bg-[#1A1A1A]" />
            )}
            <span className="mt-2 inline-block bg-[#1A1A1A] px-2 py-1 font-sans text-[11px] uppercase tracking-[0.12em] text-[#F3EDE0]">
              {project.label}
            </span>
          </Link>
        ))}
      </div>
    </section>
  );
}

export default function ScrollRings() {
  const ref = useRef<HTMLDivElement>(null);
  const stageRef = useRef<HTMLDivElement>(null);
  // The sticky stage is 100vh, which does not change when Chrome's address bar shows or hides. window.innerHeight does,
  // so ranges measured from it shifted during the scroll and snapped the animation back on iPhone.
  const stageH = () => stageRef.current?.offsetHeight || window.innerHeight;
  const lineRef = useRef<HTMLParagraphElement>(null);
  const reduced = useReducedMotion();
  const live = useInView(ref, { margin: "0px 0px -10% 0px" });
  const { scrollYProgress } = useScroll({ target: ref, offset: ["start start", "end end"] });
  const smoothProgress = useSpring(scrollYProgress, { stiffness: 140, damping: 32, mass: 0.6 });
  // Drum progress (0 to 1 over the drum's own scroll) and the handoff progress (0 to 1 over the last 100vh).
  // Until a pill is picked (orbReleased = 1), drum progress stops at ORB_HOLD however far the reader scrolls,
  // so the orb and its text never move on past the hold.
  const orbReleased = useMotionValue(0);
  // While the red-pill sequence plays, this holds its drum progress (-1 when idle). The page scroll stays put,
  // so the hero text above the orb never comes back into view.
  const autoP = useMotionValue(-1);
  const drumProgress = useTransform([smoothProgress, orbReleased, autoP], ([p, r, a]: number[]) => {
    if (a >= 0) return a;
    const drum = p / DRUM_SHARE;
    return r ? drum : Math.min(drum, ORB_HOLD);
  });
  // The concept handoff only starts once a pill is picked. Until then the orb hold blocks scrolling, but the smoothed
  // scroll can overshoot the hold, so without this the concept panels would start rolling in before the choice.
  // It also stays at 0 while the red sequence plays (autoP >= 0), so the concept card can't flash over the orb.
  const handoff = useTransform([smoothProgress, orbReleased, autoP], ([p, r, a]: number[]) => (r && a < 0 ? clampUnit(p * SPAN_VH - GLIDE_END_VH) : 0));
  // Which concept is in focus, as a continuous position (0 = Elle, 1 = the next one, ...).
  const conceptPos = useTransform(smoothProgress, (p) => Math.min(Math.max(p * SPAN_VH - (GLIDE_END_VH + 1), 0), CONCEPT_COUNT - 1));
  // Scrolls the glide so card j comes to the centre, without finishing the two rounds. It takes the next pass
  // over card j, at its resting point, so the reader can keep exploring from there.
  const bringForward = (j: number) => {
    const el = ref.current;
    if (!el) return;
    const fi = finalIdx.get();
    const steps = N * LAPS + fi;
    const cur = travelPos(smoothProgress.get() / DRUM_SHARE, fi);
    let k = Math.ceil(cur - 0.25);
    while ((((k - j) % N) + N) % N !== 0) k++;
    const target = k + 0.25;
    if (target >= steps) return;
    const drumT = FOCUS_HOLD + (target / steps) * TRAVEL_SPAN;
    const top = el.getBoundingClientRect().top + window.scrollY;
    const range = el.offsetHeight - stageH();
    window.scrollTo({ top: top + drumT * DRUM_SHARE * range, behavior: "smooth" });
  };
  const galleryFade = useTransform(handoff, (h) => 1 - clampUnit(h / 0.12));
  // The selected-work cards stay hidden through the opening headline and the orb, and fade in as the gallery opens.
  const galleryIn = useTransform(drumProgress, [0.66, 0.74], [0, 1], { clamp: true });
  const galleryOpacity = useTransform([galleryFade, galleryIn], ([a, b]: number[]) => a * b);
  // Once the gallery has faded out it must stop taking clicks, or it covers the concept panels beneath it.
  // `inert` removes it from hit-testing and keyboard focus while it stays rendered exactly as before.
  const [galleryInert, setGalleryInert] = useState(false);
  // Only the concept handoff hides the gallery (galleryFade reaches 0 at handoff 0.12), so key off that alone.
  useEffect(() => {
    const sync = (h: number) => setGalleryInert(h >= 0.12);
    sync(handoff.get());
    return handoff.on("change", sync);
  }, [handoff]);
  // A fully faded gallery is also hidden (visibility), so its invisible cards can't take clicks meant for a concept panel.
  const galleryVisibility = useTransform(galleryOpacity, (o) => (o <= 0.01 ? "hidden" : "visible"));
  // Where the glide stops: the card the reader came from, or the first card.
  const finalIdx = useMotionValue(0);
  const [landIdx, setLandIdx] = useState(0);
  const [geo, setGeo] = useState({ startX: 0, baseline: 0, w0: 0, dot: 0, endX: 0, endY: 0, end: 0 });

  useLayoutEffect(() => {
    const measure = () => {
      if (!stageRef.current || !lineRef.current) return;
      const s = stageRef.current.getBoundingClientRect();
      const l = lineRef.current.getBoundingClientRect();
      const fs = parseFloat(getComputedStyle(lineRef.current).fontSize);
      // The resting dot matches the innermost ring, so the rings grow out of it.
      const end = (Math.min(window.innerWidth * 0.92, stageH() * 0.8, 760) * 32) / 100;
      // On narrow screens the line wraps. A rule under a wrapped block would start at the box edge,
      // not at the text, so it becomes a dot centred under the text.
      // Wrapped text (narrow screens and small panes) is measured on its last line, the one with the full stop.
      // The rule runs under that line and ends at the full stop, the same as on one line.
      const range = document.createRange();
      range.selectNodeContents(lineRef.current);
      const rects = Array.from(range.getClientRects());
      const last = rects.length ? rects[rects.length - 1] : l;
      setGeo({
        startX: last.left - s.left,
        // Offsets ignore CSS transforms, so the reveal animation can't skew the measure.
        // The text baseline sits about 0.2em above the box bottom; the rule sits just under it.
        baseline: offsetTopWithin(lineRef.current, stageRef.current) + lineRef.current.offsetHeight - 0.05 * fs,
        w0: last.width,
        dot: 0.16 * fs,
        end,
        endX: s.width / 2 - end / 2,
        endY: s.height / 2 - end / 2,
      });
    };
    measure();
    document.fonts?.ready.then(measure);
    window.addEventListener("resize", measure);
    return () => window.removeEventListener("resize", measure);
  }, []);

  // Arriving from a "back to selected work" link lands on the cards, not the
  // top of the scene. FOCUS_HOLD is where the first card sits centred in the gallery.
  // "#concepts" lands on the first concept (Elle), centred.
  // Runs on a fresh load and on in-page hash links (hashchange), so a link to #selected-work lands the same way.
  const applyHashLanding = (): (() => void) | undefined => {
    const hash = window.location.hash;
    if (hash !== "#selected-work" && hash !== "#concepts") return undefined;
    // "?case=<slug>" comes from a case page's "take me back": the glide ends on that case, and the landing is there.
    const slug = new URLSearchParams(window.location.search).get("case");
    const idx = slug ? PROJECTS.findIndex((p) => p.href === `/explorations/${slug}`) : -1;
    const k = idx > 0 ? idx : 0;
    finalIdx.set(k);
    setLandIdx(k);
    // Landing here means the reader has come to the cards, so the orb intro is skipped and the hold is released.
    orbReleased.set(1);
    setPillChosen(true);
    // Selected work opens on the card emerging from the orb: measured on desktop at 29% of the section's scroll,
    // where the first card shows in the circle, before the two rounds begin.
    const share = hash === "#concepts" ? (GLIDE_END_VH + 1) / SPAN_VH : 0.29;
    // Place the smoothed progress at the landing straight away, so the page doesn't sweep through
    // the orb and drum stages on the way down.
    smoothProgress.jump(share);
    // The router scrolls to the section's top after this runs, so the landing is re-applied a few times
    // over the first second. A real scroll by the reader still wins once it is far from the target.
    const started = Date.now();
    const land = () => {
      const el = ref.current;
      if (!el) return;
      const top = el.getBoundingClientRect().top + window.scrollY + share * (el.offsetHeight - stageH());
      if (Math.abs(window.scrollY - top) > 4) window.scrollTo({ top, behavior: "instant" as ScrollBehavior });
    };
    // The router's own hash scroll can land a second or two after this, on phones, so the landing is held for
    // longer. Any touch, wheel, key or click ends it (below), so the reader is never pulled back.
    const timers = [60, 250, 600, 1000, 1500, 2200, 3000].map((ms) =>
      window.setTimeout(() => {
        if (Date.now() - started < 3500) land();
      }, ms),
    );
    // Once the reader touches, wheels or keys, they are steering: stop re-applying the landing so it can't pull them back.
    const stop = () => {
      timers.forEach((t) => window.clearTimeout(t));
      ["touchstart", "wheel", "keydown", "mousedown"].forEach((e) => window.removeEventListener(e, stop));
    };
    ["touchstart", "wheel", "keydown", "mousedown"].forEach((e) => window.addEventListener(e, stop, { passive: true }));
    return () => {
      stop();
    };
  };
  useEffect(() => {
    const cleanup = applyHashLanding();
    const onHash = () => applyHashLanding();
    window.addEventListener("hashchange", onHash);
    return () => {
      cleanup?.();
      window.removeEventListener("hashchange", onHash);
    };
  }, []);

  // After the red pill, the page plays itself from the orb through to the first gallery card, over about 7 seconds.
  // Each frame (orb, dissolve, wine glow, rings, card) follows the scroll, so the scroll drives the whole change.
  // The hold stays locked while the red sequence plays on its own (the fallback), and is released once it lands.
  const holdLock = useRef<"off" | "locked" | "done">("off");
  const playThrough = () => {
    const el = ref.current;
    if (!el) return;
    // Stop on Collins Aerospace (the card in the frame the reader was shown), centred after the glide.
    const k = PROJECTS.findIndex((p) => p.href === "/explorations/collins-aerospace");
    if (k > 0) {
      finalIdx.set(k);
      setLandIdx(k);
    }
    const top = el.getBoundingClientRect().top + window.scrollY;
    const span = el.offsetHeight - stageH();
    const toY = (drum: number) => top + drum * DRUM_SHARE * span;
    // Each frame holds for about 1.2 seconds so it can be read: the orb, the dotted orb, the wine glow, the rings, then the card.
    // The glide reaches card k for the first time after k of its (N * LAPS + k) steps.
    const cardAt = FOCUS_HOLD + TRAVEL_SPAN * (k > 0 ? k / (N * LAPS + k) : 0);
    const here = Math.min(Math.max(smoothProgress.get() / DRUM_SHARE, 0), ORB_HOLD);
    const keys: [number, number][] = [
      [0, here],
      [900, here],
      [1800, 0.66],
      [2700, 0.66],
      [3600, 0.72],
      [4500, 0.72],
      [5400, 0.74],
      [6300, 0.74],
      [8000, cardAt],
      [9000, cardAt],
    ];
    const t0 = performance.now();
    const end = keys[keys.length - 1][0];
    const step = () => {
      const now = performance.now() - t0;
      if (now >= end) {
        // Land the page on the card once, then hand the orb back to the scroll at the same position.
        holdLock.current = "done";
        setPillChosen(true);
        setLanded(true);
        window.scrollTo({ top: toY(cardAt), behavior: "instant" as ScrollBehavior });
        smoothProgress.jump(cardAt * DRUM_SHARE);
        autoP.set(-1);
        return;
      }
      let i = 0;
      while (i < keys.length - 2 && now > keys[i + 1][0]) i++;
      const [ta, da] = keys[i];
      const [tb, db] = keys[i + 1];
      const u = Math.min(1, Math.max(0, (now - ta) / (tb - ta)));
      const e = u < 0.5 ? 2 * u * u : 1 - Math.pow(-2 * u + 2, 2) / 2;
      autoP.set(da + (db - da) * e);
      window.setTimeout(step, 16);
    };
    autoP.set(here);
    step();
  };

  // Holds the orb at ORB_HOLD while no pill has been picked. A reader coming down from above stops there.
  // Once a pill is picked the hold is released, so scrolling continues as normal.
  const [pillChosen, setPillChosen] = useState(false);
  // After a pick, scrolling back up to the hold brings the orb back with only the blue pill.
  const [blueOnly, setBlueOnly] = useState(false);
  // After a pick the page waits for the reader, so a scroll cue shows until they scroll.
  const [cueOn, setCueOn] = useState(false);
  const [landed, setLanded] = useState(false);
  useEffect(() => {
    if (!landed) {
      setCueOn(false);
      return;
    }
    const y0 = window.scrollY;
    setCueOn(true);
    const onScrollCue = () => {
      if (Math.abs(window.scrollY - y0) > 40) setCueOn(false);
    };
    window.addEventListener("scroll", onScrollCue, { passive: true });
    return () => window.removeEventListener("scroll", onScrollCue);
  }, [landed]);
  // Once a pill is picked, scrolling back up to the orb hold re-engages the hold with the blue pill only.
  useEffect(() => {
    if (!pillChosen) return;
    let maxY = window.scrollY;
    const onScroll = () => {
      const el = ref.current;
      if (!el) return;
      const y = window.scrollY;
      maxY = Math.max(maxY, y);
      const top = el.getBoundingClientRect().top + window.scrollY;
      const holdY = top + ORB_HOLD * DRUM_SHARE * (el.offsetHeight - stageH());
      // maxY > holdY: the reader has gone past the hold. The red sequence keeps the page at the hold until it lands, so it isn't caught here.
      if (maxY > holdY + 50 && y <= holdY + 2) {
        autoP.set(-1);
        orbReleased.set(0);
        setBlueOnly(true);
        setPillChosen(false);
      }
    };
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, [pillChosen, autoP, orbReleased]);

  useEffect(() => {
    if (pillChosen) return;
    holdLock.current = "off";
    const holdPos = () => {
      const el = ref.current;
      if (!el) return null;
      const top = el.getBoundingClientRect().top + window.scrollY;
      return top + ORB_HOLD * DRUM_SHARE * (el.offsetHeight - stageH());
    };
    // Scrolling down past the hold is refused (wheel, touch, keys); scrolling back up is allowed.
    const atHold = () => {
      const h = holdPos();
      return h !== null && window.scrollY >= h - 2;
    };
    // Fallback for devices where the block doesn't catch a scroll: the reader is put back on the hold with both pills
    // showing. If they still don't pick after a few seconds, the red sequence plays, so the transition,
    // selected work, concepts and brands still follow.
    let carried = false;
    let carryTimer = 0;
    let settleTimer = 0;
    // Snapping on every scroll event fights the finger and the phone's momentum, which shows as the page jumping
    // up and then down. So the check waits until the scroll has settled, then puts the reader back on the hold once.
    const onScroll = () => {
      window.clearTimeout(settleTimer);
      settleTimer = window.setTimeout(settle, 120);
    };
    const settle = () => {
      const h = holdPos();
      const raw = window.scrollY;
      if (holdLock.current === "done" || h === null || raw <= h) return;
      window.scrollTo({ top: h, behavior: "instant" as ScrollBehavior });
      if (holdLock.current === "locked") return;
      // A small overshoot is just snapped back. Only a scroll well past the hold counts as the block failing.
      if (!carried && raw > h + 120) {
        carried = true;
        carryTimer = window.setTimeout(() => {
          // Lock the hold, put the reader back on it, and play the red sequence. The lock lifts when it lands.
          holdLock.current = "locked";
          const at = holdPos();
          if (at !== null) window.scrollTo({ top: at, behavior: "instant" as ScrollBehavior });
          orbReleased.set(1);
          playThrough();
        }, 4000);
      }
    };
    const onWheel = (e: WheelEvent) => {
      if (holdLock.current !== "done" && e.deltaY > 0 && atHold()) e.preventDefault();
    };
    let touchY = 0;
    const onTouchStart = (e: TouchEvent) => {
      touchY = e.touches[0].clientY;
    };
    const onTouchMove = (e: TouchEvent) => {
      const dy = touchY - e.touches[0].clientY;
      touchY = e.touches[0].clientY;
      if (holdLock.current !== "done" && dy > 0 && atHold()) e.preventDefault();
    };
    const onKey = (e: KeyboardEvent) => {
      const down = ["ArrowDown", "PageDown", "End", " "].includes(e.key);
      if (holdLock.current !== "done" && down && atHold() && !(e.target instanceof HTMLInputElement || e.target instanceof HTMLTextAreaElement)) e.preventDefault();
    };
    window.addEventListener("scroll", onScroll, { passive: true });
    window.addEventListener("wheel", onWheel, { passive: false });
    window.addEventListener("touchstart", onTouchStart, { passive: true });
    window.addEventListener("touchmove", onTouchMove, { passive: false });
    window.addEventListener("keydown", onKey);
    return () => {
      window.clearTimeout(carryTimer);
      window.clearTimeout(settleTimer);
      window.removeEventListener("scroll", onScroll);
      window.removeEventListener("wheel", onWheel);
      window.removeEventListener("touchstart", onTouchStart);
      window.removeEventListener("touchmove", onTouchMove);
      window.removeEventListener("keydown", onKey);
    };
  }, [pillChosen]);

  const ease = (t: number) => (t < 0.5 ? 4 * t * t * t : 1 - Math.pow(-2 * t + 2, 3) / 2);
  const clamp01 = (t: number) => Math.min(Math.max(t, 0), 1);
  const lerp = (a: number, b: number, t: number) => a + (b - a) * t;

  const drawT = useTransform(drumProgress, (p) => ease(clamp01((p - 0.04) / 0.12)));
  const shrinkT = useTransform(drumProgress, (p) => ease(clamp01((p - 0.16) / 0.08)));
  const travelT = useTransform(drumProgress, (p) => ease(clamp01((p - 0.22) / 0.2)));

  const morphLeft = useTransform([drawT, shrinkT, travelT], ([d, sh, tr]: number[]) => {
    const toDot = geo.startX + geo.w0 - geo.dot;
    const dotLeft = lerp(geo.startX, toDot, sh);
    return lerp(d < 1 ? geo.startX : dotLeft, geo.endX, tr);
  });
  const morphTop = useTransform([shrinkT, travelT], ([sh, tr]: number[]) => {
    const size = lerp(3, geo.dot, sh);
    const atDot = geo.baseline - size;
    return lerp(atDot, geo.endY, tr);
  });
  const morphWidth = useTransform([drawT, shrinkT, travelT], ([d, sh, tr]: number[]) => {
    const line = geo.w0 * d;
    const dot = lerp(line, geo.dot, sh);
    return lerp(dot, geo.end, tr);
  });
  const morphHeight = useTransform([shrinkT, travelT], ([sh, tr]: number[]) => {
    const dot = lerp(3, geo.dot, sh);
    return lerp(dot, geo.end, tr);
  });
  const morphRadius = useTransform(shrinkT, (sh) => `${999 * sh}px`);
  // Once the dot has landed, the orb's visor and eyes fade in on it before it breaks apart.
  // The visor and eyes fade out before the fill, so the wine fill returns clean.
  const orbT = useTransform(drumProgress, [0.32, 0.42, 0.53, 0.59], [0, 1, 1, 0], { clamp: true });
  // The wine field arrives as the circle reaches full size, so the two never show muddied together.
  const fillT = useTransform(drumProgress, [0.7, 0.8], [0, 1], { clamp: true });
  // As the prompt lands, the orb hops once, as if it has just spotted the reader.
  // The hop peaks while the wink holds, so the two read as one beat.
  const hopY = useTransform(drumProgress, [0.42, 0.46, 0.5, 0.54], [0, -10, 0, 0], { clamp: true });
  // A quick wink just before the orb breaks apart.
  // The left eye closes into a deliberate arch and holds for a beat, then reopens.
  // The swap is a hard cut, so the eye and the arch never show together.
  const pillT = useTransform(drumProgress, [0.46, 0.4605, 0.49, 0.4905], [1, 0, 0, 1], { clamp: true });
  const archT = useTransform(drumProgress, [0.46, 0.4605, 0.49, 0.4905], [0, 1, 1, 0], { clamp: true });
  // The dark body fades in as the wine line settles into the orb.
  const darkT = useTransform(drumProgress, [0.3, 0.4], [0, 1], { clamp: true });
  // The fill uses the shared easing curve. The landing wobble is layered on separately below.
  const morphScale = useTransform(drumProgress, (p) => {
    // One continuous ease from the held orb to the full-size field, so the growth never stalls or jumps.
    if (p < 0.64) return 1;
    if (p < 0.8) return 1 + easeInOut((p - 0.64) / 0.16) * (DISK_FILL - 1);
    return DISK_FILL;
  });
  // The dot turns semi-transparent while it waits for the prompt, then fades as it breaks into fragments.
  // It returns as a solid wine fill once the sphere has been held.
  const discOpacity = useTransform(drumProgress, [0.4, 0.43, 0.46, 0.5, 0.7, 0.72], [1, 1, 1, 1, 1, 1], { clamp: true });
  // The neuron orb takes over the dark orb once the visor and prompt have faded.
  // It stays through the growth, so the black circle grows with the network, and fades into the fill.
  // The dots settle in during the hold, travel with the circle as it grows, and dissolve into the wine field.
  const neuronT = useTransform(drumProgress, [0.52, 0.58, 0.62, 0.7], [0, 1, 1, 0], { clamp: true });
  const textOpacity = useTransform(drumProgress, [0.24, 0.3], [1, 0], { clamp: true });
  const scaffoldOpacity = useTransform(drumProgress, [0.42, 0.46, 0.7, 0.76], [0, 1, 1, 0], { clamp: true });
  const scaffoldScale = useTransform(drumProgress, [0.7, 0.76], [1, 0.6], { clamp: true });
  // The prompt appears under the held orb, then fades as the orb breaks apart.
  const promptOpacity = useTransform(drumProgress, [0.38, 0.44, 0.5, 0.68], [0, 1, 1, 0], { clamp: true });
  // The prompt (its line and pills) stays while the orb holds, and goes once a pill is picked (the orb sequence starts).
  const promptShown = useTransform([promptOpacity, orbReleased], ([o, r]: number[]) => (r ? 0 : o));

  if (reduced) return <StaticRings />;

  return (
    <div id="selected-work" ref={ref} className="relative bg-[#F3EDE0] text-[#1A1A1A]" style={{ height: `${TOTAL_VH * 100}vh` }}>
      {/* overflow-clip, not hidden: a hidden box can be scrolled by focus or scrollIntoView, which cropped the concept panels under the header. */}
      <div ref={stageRef} className="sticky top-0 h-screen overflow-clip">
        <motion.div
          className="absolute inset-x-0 top-[22vh] px-6 text-center font-serif font-light leading-[1] text-[clamp(2.75rem,7vw,7rem)]"
          style={{ opacity: textOpacity }}
        >
          <p ref={lineRef} className="inline-block max-w-full break-words">
            {hero.line2A.replace(/\.$/, "")}
          </p>
        </motion.div>


        <motion.div
          className="absolute bg-[#6B1E2E]"
          style={{
            opacity: discOpacity,
            left: morphLeft,
            top: morphTop,
            width: morphWidth,
            height: morphHeight,
            borderRadius: morphRadius,
            scale: morphScale,
            transformOrigin: "center",
            boxShadow: "inset 0 0 16px rgba(142,43,64,0.6)",
          }}
        >
          {/* The drawn line stays wine. Near-black comes in only as the orb forms. */}
          <motion.div
            className="absolute inset-0"
            style={{
              opacity: darkT,
              borderRadius: morphRadius,
              background: "radial-gradient(circle at 35% 30%, #2a0e15, #000 72%)",
            }}
          />
          {/* Same blink and look as the case-study bot */}
          <style>{`@keyframes orb-blink { 0%, 90%, 100% { transform: scaleY(1); } 94% { transform: scaleY(0.1); } } @keyframes orb-look { 0%, 100% { transform: translateX(0); } 25% { transform: translateX(-3px); } 75% { transform: translateX(3px); } }`}</style>
          {/* The dots live inside the circle, so they grow with it as one unit. SVG keeps them sharp. */}
          <motion.div className="absolute inset-0" style={{ opacity: neuronT }}>
            <NeuronOrb opacity={neuronT} />
          </motion.div>
          <motion.div className="absolute inset-0 bg-[#6B1E2E]" style={{ opacity: fillT, borderRadius: morphRadius }} />
          {/* The wine visor and cream eyes, matching the case-study bot */}
          {/* The hop sits on a wrapper so it doesn't override the visor's centring transform */}
          <motion.div className="absolute inset-0" style={{ y: hopY }}>
          <motion.div
            className="absolute left-1/2 top-1/2 h-[44%] w-[69%] -translate-x-1/2 -translate-y-1/2 rounded-[18%_/_28%] bg-[linear-gradient(90deg,#6B1E2E,#8E2B40,#6B1E2E)] shadow-[0_0_16px_rgba(142,43,64,0.7)]"
            style={{ opacity: orbT }}
          >
            <span className="absolute inset-0 flex items-center justify-center gap-[18%] motion-safe:animate-[orb-look_6s_ease-in-out_infinite]">
              <span className="relative block h-[43%] w-[9%]">
                <motion.span className="absolute inset-0 block" style={{ opacity: pillT }}>
                  <span className="block h-full w-full rounded-full bg-[#F3EDE0] motion-safe:animate-[orb-blink_4s_ease-in-out_infinite]" />
                </motion.span>
                <motion.span
                  className="absolute left-1/2 top-1/2 block h-[50%] w-[220%] -translate-x-1/2 -translate-y-1/2 rounded-t-full border-t-[3px] border-[#F3EDE0]"
                  style={{ opacity: archT }}
                />
              </span>
              <span className="block h-[43%] w-[9%] rounded-full bg-[#F3EDE0] motion-safe:animate-[orb-blink_4s_ease-in-out_infinite]" />
            </span>
          </motion.div>
          </motion.div>
        </motion.div>


        <div
          aria-hidden="true"
          className="pointer-events-none fixed inset-x-0 bottom-8 z-20 flex flex-col items-center gap-3 font-mono text-[11px] uppercase tracking-[0.25em] text-[#F3EDE0]/80 transition-opacity duration-500"
          style={{ opacity: cueOn ? 1 : 0 }}
        >
          <span>Scroll</span>
          <span className="block h-10 w-px bg-[#F3EDE0]/70 motion-safe:animate-pulse" />
        </div>

        <OrbPrompt opacity={promptShown} progress={drumProgress} blueOnly={blueOnly} onChoose={() => { orbReleased.set(1); setPillChosen(true); }} onRed={playThrough} />

        <div className="absolute left-1/2 top-1/2 h-[min(92vw,80vh,760px)] w-[min(92vw,80vh,760px)] -translate-x-1/2 -translate-y-1/2">
          <motion.div className="absolute inset-0" style={{ opacity: scaffoldOpacity, scale: scaffoldScale }}>
          </motion.div>
        </div>

        <Portal progress={drumProgress} />
        <div className="absolute inset-0" inert={galleryInert || undefined}>
          <motion.div className="absolute inset-0" style={{ opacity: galleryOpacity, visibility: galleryVisibility }}>
            <Gallery progress={drumProgress} finalIdx={finalIdx} onBringForward={bringForward} />
          </motion.div>
        </div>
        <ConceptHandoff h={handoff} pos={conceptPos} project={PROJECTS[landIdx]} concepts={concepts} />
      </div>
    </div>
  );
}
