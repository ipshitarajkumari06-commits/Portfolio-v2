"use client";

import { useEffect, useRef, useState } from "react";
import { motion, useMotionValueEvent, useTransform, type MotionValue } from "framer-motion";
import { useRouter } from "next/navigation";

type Props = {
  opacity: MotionValue<number>;
  // The scroll progress of the orb sequence. The text starts once the orb has formed.
  progress: MotionValue<number>;
  // Only the blue pill is offered (after a red pick, when the reader scrolls back up to the orb).
  blueOnly?: boolean;
  // Called when a reader picks a pill, which releases the orb hold.
  onChoose?: () => void;
  // Called when the red pill is picked: the page then plays through to the gallery.
  onRed?: () => void;
};

// 0: nothing yet, 1: first line, 2: "The choice is yours.", 3: the pills.
export type Stage = 0 | 2 | 3;

const LINE_TWO = "The choice is yours.";

// Red pill: everything experiential. Blue pill: beyond experiential.
// The three stages share one grid cell, so the box keeps the size of the pills throughout.
export function PillChoice({ stage = 3, onDark = true, blueOnly = false, onChoose, onRed }: { stage?: Stage; onDark?: boolean; blueOnly?: boolean; onChoose?: () => void; onRed?: () => void }) {
  // Each pill is a domed, lit capsule: a top-to-bottom gradient, a specular rim, a thick base lip and a drop shadow.
  // Matte-lit capsules: a soft top-to-bottom shade in the site's wine and slate, a fine top rim and a thin base lip.
  const pill =
    "whitespace-nowrap rounded-full px-7 py-3 font-sans text-[15px] font-medium tracking-[0.01em] text-[#FBF6EC] transition-[transform,filter,box-shadow] duration-200 ease-out hover:-translate-y-px hover:brightness-110 active:translate-y-[2px] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#F3EDE0] [font-family:var(--font-body),sans-serif]";
  const pillFace = (top: string, mid: string, low: string) => ({
    backgroundImage: `linear-gradient(180deg, ${top} 0%, ${mid} 55%, ${low} 100%)`,
    boxShadow: `inset 0 1px 0 rgba(255,255,255,0.18), 0 2px 0 ${low}, 0 6px 10px -4px rgba(0,0,0,0.5)`,
    textShadow: "0 1px 1px rgba(0,0,0,0.3)",
    fontFamily: "var(--font-body), 'Helvetica Neue', Arial, sans-serif",
  });
  // Wine for events, slate for everything else: both sit inside the site's palette.
  const redFace = pillFace("#A8374D", "#8E2B40", "#5E1828");
  const blueFace = pillFace("#3F6A94", "#2D5179", "#1B3350");
  const text = `pointer-events-none font-serif text-[16px] font-light italic leading-none [grid-area:1/1] ${onDark ? "text-[#F3EDE0]/90" : "text-[#1A1A1A]/80"}`;
  const showPills = stage === 3;
  // Red carries on into the events work. Blue skips to the next non-event section, which is not built yet.
  const router = useRouter();
  const goRed = () => {
    onChoose?.();
    onRed?.();
  };
  // A client-side route change keeps the home page on screen until the blue pill page is ready. A full page
  // load on iPad showed the Elle case and Selected Work for a moment first.
  const goBlue = () => {
    onChoose?.();
    router.push("/blue-pill");
  };
  return (
    <div className="grid place-items-center gap-4">
      <motion.p className={text} initial={false} animate={{ opacity: stage === 2 || stage === 3 ? 1 : 0 }} transition={{ duration: 0.6 }} aria-hidden="true">
        {LINE_TWO}
      </motion.p>
      <motion.div
        className={`relative z-10 flex flex-wrap items-center justify-center gap-3 [grid-area:2/1] ${showPills ? "" : "pointer-events-none"}`}
        initial={false}
        animate={{ opacity: showPills ? 1 : 0 }}
        // The pills sit in their own row under "The choice is yours.", so the line stays in view.
        transition={{ duration: 0.6 }}
      >
        {!blueOnly && (
          <button type="button" onClick={goRed} tabIndex={showPills ? 0 : -1} className={pill} style={redFace}>
            Red pill: Everything experiential
          </button>
        )}
        <button type="button" onClick={goBlue} tabIndex={showPills ? 0 : -1} className={pill} style={blueFace}>
          Blue pill: Beyond experiential
        </button>
      </motion.div>
    </div>
  );
}

// The orb's intro. Once the orb has formed, the text plays on a timer while the orb holds:
// "The choice is yours.", then the pills. It plays once.
export default function OrbPrompt({ opacity, progress, blueOnly = false, onChoose, onRed }: Props) {
  const [stage, setStage] = useState<Stage>(0);
  const started = useRef(false);
  const timers = useRef<number[]>([]);

  // Start the text only once the orb has settled at its hold (the reader has stopped there), and only once.
  // Starting earlier let the text run while the reader was still scrolling into place, so it was missed.
  useMotionValueEvent(progress, "change", (v) => {
    if (v < 0.499 || started.current) return;
    started.current = true;
    timers.current.push(window.setTimeout(() => setStage(2), 0));
    timers.current.push(window.setTimeout(() => setStage(3), 500));
  });

  useEffect(() => {
    const list = timers.current;
    return () => list.forEach((id) => window.clearTimeout(id));
  }, []);

  // Sits above the gallery layer, which is also absolute and would otherwise take the clicks.
  // It only takes clicks while it is visible, so it never blocks the gallery behind it.
  const pointer = useTransform(opacity, (v) => (v > 0.5 ? "auto" : "none"));

  return (
    <motion.div
      className="absolute left-1/2 top-[calc(50%+min(92vw,80vh,760px)*0.16+32px)] z-20 w-max max-w-[92vw] -translate-x-1/2"
      style={{ opacity, pointerEvents: pointer }}
    >
      <div className="relative overflow-hidden rounded-2xl p-px shadow-[0_0_2px_rgba(240,138,160,0.3)]">
        <style>{`@keyframes orb-spin { to { transform: rotate(360deg); } }`}</style>
        {/* A bright rose line that runs round the box */}
        <div
          aria-hidden="true"
          className="absolute -inset-full bg-[conic-gradient(from_0deg,transparent_0deg,#C2566E_240deg,#F08AA0_330deg,transparent_360deg)] motion-safe:animate-[orb-spin_3s_linear_infinite]"
        />
        <div className="relative rounded-[14px] bg-[#141414] px-5 py-3.5">
          <PillChoice stage={stage} blueOnly={blueOnly} onChoose={onChoose} onRed={onRed} />
        </div>
      </div>
    </motion.div>
  );
}
