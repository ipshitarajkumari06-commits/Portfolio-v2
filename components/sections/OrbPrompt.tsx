"use client";

import { motion, type MotionValue } from "framer-motion";

type Props = {
  opacity: MotionValue<number>;
};

// The orb's intro line. It sits under the held dot while the sequence pauses,
// then fades as the dot breaks apart. No replies are needed.
export default function OrbPrompt({ opacity }: Props) {
  return (
    <motion.div
      className="absolute left-1/2 top-[calc(50%+min(92vw,80vh,760px)*0.16+32px)] -translate-x-1/2"
      style={{ opacity }}
    >
      <div className="relative overflow-hidden rounded-2xl p-[2px] shadow-[0_0_6px_rgba(194,86,110,0.9),0_0_20px_rgba(194,86,110,0.7),0_0_40px_rgba(142,43,64,0.5)]">
        <style>{`@keyframes orb-spin { to { transform: rotate(360deg); } }`}</style>
        {/* A maroon line that runs round the bubble */}
        <div
          aria-hidden="true"
          className="absolute -inset-full bg-[conic-gradient(from_0deg,transparent_0deg,#8E2B40_240deg,#C2566E_330deg,transparent_360deg)] motion-safe:animate-[orb-spin_3s_linear_infinite]"
        />
        <div className="relative rounded-[14px] bg-[#141414] px-5 py-3">
          <p className="whitespace-nowrap font-sans text-lg font-light leading-relaxed text-[#F3EDE0]/90">Avengers, assembled? Let's go.</p>
        </div>
      </div>
    </motion.div>
  );
}
