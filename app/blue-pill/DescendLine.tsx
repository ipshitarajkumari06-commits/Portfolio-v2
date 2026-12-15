"use client";

import { useRef, type ReactNode } from "react";
import { motion, useReducedMotion, useScroll, useSpring, useTransform } from "framer-motion";

// The reel's progress bar. It sits just under the reel and fills red as the reel plays. As the reader
// scrolls, it sticks to the screen and drifts down with them, turns cyan on the way, and settles into
// the AI section's cyan scan line. The AI section reveals beneath it.
const RED = "#E8553D";
const CYAN = "#5CE1E6";

export default function DescendLine({
  children,
}: {
  children: ReactNode;
}) {
  const ref = useRef<HTMLDivElement>(null);
  const reduce = useReducedMotion();
  // Progress across the sticky stretch: 0 when the bar reaches its sticky point, 1 when the bridge leaves.
  const { scrollYProgress } = useScroll({ target: ref, offset: ["start start", "end end"] });
  const progress = useSpring(scrollYProgress, { stiffness: 200, damping: 32, restDelta: 0.001 });

  // While stuck, the bar drifts down the screen with the reader.
  const drift = useTransform(progress, [0, 1], reduce ? ["0vh", "0vh"] : ["0vh", "24vh"]);
  // Red while it leaves the reel, cyan once it matches the AI section's colour.
  const cyanAmount = useTransform(progress, [0.15, 0.6], reduce ? [1, 1] : [0, 1]);
  const redAmount = useTransform(cyanAmount, (v) => 1 - v);
  // The cream section turns into the AI section's navy as the reader scrolls.
  const navyAmount = useTransform(progress, [0.1, 0.7], [0, 1]);
  // The AI section is uncovered from its top edge once the cream has turned navy, so the two never show half-changed.
  const reveal = useTransform(progress, [0.7, 1], reduce ? ["inset(0% 0% 0% 0%)", "inset(0% 0% 0% 0%)"] : ["inset(0% 0% 100% 0%)", "inset(0% 0% 0% 0%)"]);

  return (
    <>
      {/* Starts under the reel's bottom rule, so the bar sits where the reel's progress bar was */}
      <div ref={ref} className="relative -mt-24 h-[130vh]">
        {/* The navy fades in below the bar's starting spot, so the cream section turns into the AI section */}
        <motion.div
          aria-hidden="true"
          className="absolute inset-x-0 bottom-0 top-0 bg-[#04090F]"
          style={{ opacity: navyAmount }}
        />
        {/* The reel's progress bar: fills with the reel, then becomes the travelling line */}
        <div className="sticky top-[64vh] mx-6 h-px sm:mx-12">
          <motion.div aria-hidden="true" className="absolute inset-0 h-[2px] -translate-y-px" style={{ y: drift }}>
            <motion.div className="absolute inset-0 bg-[#0F1B33]/15" style={{ opacity: redAmount }} />
            <motion.div className="un-reel-progress absolute inset-0 bg-[#E8553D]" style={{ opacity: redAmount }} />
            <motion.div
              className="un-reel-progress absolute inset-0"
              style={{ background: CYAN, opacity: cyanAmount, boxShadow: `0 0 10px ${CYAN}66` }}
            />
          </motion.div>
        </div>

      </div>

      <motion.div style={{ clipPath: reveal }}>{children}</motion.div>
    </>
  );
}
