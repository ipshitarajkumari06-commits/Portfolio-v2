"use client";

import { useEffect, useRef, useState } from "react";
import { motion, useMotionValueEvent, useTransform, type MotionValue } from "framer-motion";

type Props = {
  opacity: MotionValue<number>;
  // The scroll progress of the orb sequence. The text starts once the orb has formed.
  progress: MotionValue<number>;
  // Called when a reader picks a pill, which releases the orb hold.
  onChoose?: () => void;
};

// 0: nothing yet, 1: first line, 2: "The choice is yours.", 3: the pills.
export type Stage = 0 | 1 | 2 | 3;

const LINE_ONE = "Two pills. No side effects. Mostly.";
const LINE_TWO = "The choice is yours.";

// Red pill: events. Blue pill: everything else.
// The three stages share one grid cell, so the box keeps the size of the pills throughout.
export function PillChoice({ stage = 3, onDark = true, onChoose }: { stage?: Stage; onDark?: boolean; onChoose?: () => void }) {
  const pill =
    "whitespace-nowrap rounded-full px-5 py-2.5 font-sans text-[14px] font-light text-[#F3EDE0] transition-transform duration-300 hover:-translate-y-0.5 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#F3EDE0]";
  const text = `pointer-events-none font-serif text-[16px] font-light italic leading-none [grid-area:1/1] ${onDark ? "text-[#F3EDE0]/90" : "text-[#1A1A1A]/80"}`;
  const showPills = stage === 3;
  // Red carries on into the events work. Blue skips to the next non-event section, which is not built yet.
  const goRed = () => {
    onChoose?.();
    window.scrollBy({ top: window.innerHeight * 0.6, behavior: "smooth" });
  };
  const goBlue = () => {
    onChoose?.();
    document.getElementById("beyond-events")?.scrollIntoView({ behavior: "smooth", block: "start" });
  };
  return (
    <div className="grid place-items-center">
      <motion.p className={text} initial={false} animate={{ opacity: stage === 1 ? 1 : 0 }} transition={{ duration: 0.6 }} aria-hidden="true">
        {LINE_ONE}
      </motion.p>
      <motion.p className={text} initial={false} animate={{ opacity: stage === 2 ? 1 : 0 }} transition={{ duration: 0.6 }} aria-hidden="true">
        {LINE_TWO}
      </motion.p>
      <motion.div
        className={`relative z-10 flex flex-wrap items-center justify-center gap-3 [grid-area:1/1] ${showPills ? "" : "pointer-events-none"}`}
        initial={false}
        animate={{ opacity: showPills ? 1 : 0 }}
        // The pills wait for the last line to clear, so the two never overlap.
        transition={{ duration: 0.6, delay: showPills ? 0.6 : 0 }}
      >
        <button type="button" onClick={goRed} tabIndex={showPills ? 0 : -1} className={`${pill} bg-[#D7263D]`}>
          Red pill: events
        </button>
        <button type="button" onClick={goBlue} tabIndex={showPills ? 0 : -1} className={`${pill} bg-[#2A6FB0]`}>
          Blue pill: everything else
        </button>
      </motion.div>
    </div>
  );
}

// The orb's intro. Once the orb has formed, the text plays on a timer while the orb holds:
// "Two pills…", then "The choice is yours.", then the pills. It plays once.
export default function OrbPrompt({ opacity, progress, onChoose }: Props) {
  const [stage, setStage] = useState<Stage>(0);
  const started = useRef(false);
  const timers = useRef<number[]>([]);

  // Start the text only once the orb has settled at its hold (the reader has stopped there), and only once.
  // Starting earlier let the text run while the reader was still scrolling into place, so it was missed.
  useMotionValueEvent(progress, "change", (v) => {
    if (v < 0.499 || started.current) return;
    started.current = true;
    timers.current.push(window.setTimeout(() => setStage(1), 0));
    timers.current.push(window.setTimeout(() => setStage(2), 2600));
    timers.current.push(window.setTimeout(() => setStage(3), 5400));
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
      <div className="relative overflow-hidden rounded-2xl p-px shadow-[0_0_4px_rgba(240,138,160,0.95),0_0_10px_rgba(220,90,120,0.7)]">
        <style>{`@keyframes orb-spin { to { transform: rotate(360deg); } }`}</style>
        {/* A bright rose line that runs round the box */}
        <div
          aria-hidden="true"
          className="absolute -inset-full bg-[conic-gradient(from_0deg,transparent_0deg,#C2566E_240deg,#F08AA0_330deg,transparent_360deg)] motion-safe:animate-[orb-spin_3s_linear_infinite]"
        />
        <div className="relative rounded-[14px] bg-[#141414] px-6 py-4">
          <PillChoice stage={stage} onChoose={onChoose} />
        </div>
      </div>
    </motion.div>
  );
}
