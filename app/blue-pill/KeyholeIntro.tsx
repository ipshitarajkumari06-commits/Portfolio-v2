"use client";

import { useEffect, useLayoutEffect, useRef, useState, type ReactNode } from "react";
import { motion, useMotionValue, useReducedMotion, useScroll, useTransform } from "framer-motion";

// One continuous scroll move. The corridor sits full-screen underneath; a keyhole window shows it,
// grows until it fills the screen, the camera pushes through the far doorway into the cloud,
// and a dark keyhole in the cloud opens onto the page.

// Keyhole geometry in the corridor's own 1080x1920 coordinates.
const KEY_HEAD = { cx: 540, cy: 880, r: 170 };
const KEY_STEM = "M470 1000 L610 1000 L680 1400 L400 1400 Z";
const RIM_HEAD = { cx: 540, cy: 880, r: 194 };
const RIM_STEM = "M446 1000 L634 1000 L706 1424 L374 1424 Z";
const KEY_ORIGIN = "540px 1055px";

export default function KeyholeIntro({ children }: { children: ReactNode }) {
  const ref = useRef<HTMLDivElement>(null);
  const stageRef = useRef<HTMLDivElement>(null);
  // Scroll progress through the intro, measured from the page scroll. It is computed from fixed
  // numbers taken while the stage is pinned, so the layout change at the end cannot move it.
  const p = useMotionValue(0);
  const { scrollY } = useScroll();
  const [done, setDone] = useState(false);
  // The UN page takes focus and clicks only once its keyhole is open (progress 0.84).
  const [shown, setShown] = useState(false);
  const unRef = useRef<HTMLDivElement>(null);
  const reduce = useReducedMotion();

  // Progress is a pure function of the current scroll position. Nothing is latched, so a
  // client navigation that arrives with a stale scroll position is corrected on the next update.
  // The track is 400vh and the stage is one screen tall, so the scrolled range is always 300vh.
  // The stage height the intro is measured against. It is read once, while the stage is still pinned at 100vh, so it
  // does not move when Chrome's address bar shows or hides (window.innerHeight does, which shifted the scroll and snapped the animation).
  const stageVh = useRef(0);
  const update = (y: number) => {
    const el = ref.current;
    const top = el ? el.getBoundingClientRect().top + window.scrollY : 0;
    const range = (stageVh.current || window.innerHeight) * 3;
    const v = Math.min(1, Math.max(0, (y - top) / range));
    p.set(v);
    setDone(v >= 1);
    setShown(v >= 0.84);
  };

  useLayoutEffect(() => {
    // The site scrolls smoothly, so the router's scroll-to-top on client navigation animates from the
    // previous page's position and the intro plays backward through its states. Make the reset instant
    // while the intro is mounted, then start at the top.
    const root = document.documentElement;
    const prevBehavior = root.style.scrollBehavior;
    root.style.scrollBehavior = "auto";
    if (!window.location.hash && window.scrollY > 0) window.scrollTo(0, 0);
    stageVh.current = stageRef.current?.offsetHeight || window.innerHeight;
    update(window.scrollY);
    // The router's own scroll-to-top can land a frame after this, and iOS can ignore the first reset.
    // Repeat the reset briefly so the intro never starts partway along the track.
    const started = Date.now();
    const reset = () => {
      if (!window.location.hash && window.scrollY > 0 && Date.now() - started < 1200) window.scrollTo(0, 0);
      update(window.scrollY);
    };
    const timers = [60, 250, 600].map((ms) => window.setTimeout(reset, ms));
    // Only a width change (rotation) re-reads the stage height; address-bar changes do not.
    let lastW = window.innerWidth;
    const onResize = () => {
      if (window.innerWidth !== lastW) {
        lastW = window.innerWidth;
        stageVh.current = stageRef.current?.offsetHeight || window.innerHeight;
      }
      update(window.scrollY);
    };
    window.addEventListener("resize", onResize);
    return () => {
      timers.forEach((t) => window.clearTimeout(t));
      window.removeEventListener("resize", onResize);
      root.style.scrollBehavior = prevBehavior;
    };
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  // Re-run once fonts and images have loaded, since they can move the track.
  useEffect(() => {
    const settle = () => update(window.scrollY);
    window.addEventListener("load", settle);
    document.fonts?.ready.then(settle);
    const prevRestore = window.history.scrollRestoration;
    window.history.scrollRestoration = "manual";
    return () => {
      window.removeEventListener("load", settle);
      window.history.scrollRestoration = prevRestore;
    };
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  useLayoutEffect(() => {
    return scrollY.on("change", (y) => update(y));
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [scrollY]);

  // Reduced motion: the same sequence of states, with the camera moves and drift held still.
  const ringsScale = useTransform(p, [0, 0.3, 0.9], reduce ? [1, 1, 1] : [1, 1.12, 2.4]);
  const keyScale = useTransform(p, [0, 0.3, 0.45], reduce ? [1, 1, 1] : [1, 1.4, 12]);
  const keyStyle = { scale: keyScale, transformOrigin: KEY_ORIGIN, transformBox: "view-box" } as const;
  const pushScale = useTransform(p, [0.3, 0.6, 0.84], reduce ? [1, 1, 1] : [1, 6, 14]);
  // Same zoom centre, in the corridor's own 1080x1920 units (540 / 895), for the SVG image.
  const corridorSvgStyle = { scale: pushScale, transformOrigin: "540px 895px", transformBox: "view-box" } as const;
  // The cloud softens as the camera nears it, so it turns to mist rather than a hard-edged photo.
  // Late in the scroll the cloud swells, darkens and blurs into smoke.
  const smokeOpacity = useTransform(p, [0.6, 0.84], [0, 0.45]);
  // Once the keyhole opens, the smoke goes solid so the page only shows through the hole.
  const solidOpacity = useTransform(p, [0.8, 0.84], [0, 1]);
  // Drifting cloud texture over the purple, so the camera reads as moving through cloud.
  const cloudFx = useTransform(p, [0.82, 0.9], reduce ? [0, 0] : [0, 0.9]);
  // The keyhole in the smoke zooms open onto the UN section, the same way the first keyhole opened the corridor.
  // Hidden until the stage covers the screen, so the rings show through at the start.
  const childrenOpacity = useTransform(p, [0.83, 0.84], [0, 1]);
  // The UN page is at full size underneath from the start, so the keyhole window shows it at its true framing,
  // the same way the corridor showed through the first keyhole.
  const childrenStyle = { opacity: childrenOpacity } as const;
  // Set on the element itself: React 18 does not take a boolean inert prop.
  useEffect(() => {
    unRef.current?.toggleAttribute("inert", !shown);
  }, [shown]);
  const holeScale = useTransform(p, [0.84, 0.86, 0.98], reduce ? [14, 14, 14] : [0, 1, 14]);
  const holeStyle = { scale: holeScale, transformOrigin: KEY_ORIGIN, transformBox: "view-box" } as const;
  const titleOpacity = useTransform(p, [0, 0.2, 0.27], [1, 1, 0]);

  return (
    // While the intro runs, the stage is pinned inside a 400vh track. Once the keyhole has opened,
    // the track is released: the stage sits in normal flow below the intro's scroll distance and the UN page scrolls with the page.
    <div ref={ref} className={done ? "relative pt-[300vh]" : "relative h-[400vh]"}>
      <div ref={stageRef} className={done ? "relative h-auto overflow-hidden bg-[#08050F]" : "sticky top-0 h-screen overflow-hidden bg-[#08050F]"}>
        {/* Concentric rings, behind everything */}
        <div className={`absolute inset-0 flex items-center justify-center ${done ? "hidden" : ""}`}>
          <motion.div
            style={{ scale: ringsScale }}
            className="absolute h-[200vmax] w-[200vmax] rounded-full"
          >
            {/* Gentle breathing pulse, so the rings stay alive while the page sits still */}
            <motion.div
              animate={reduce ? undefined : { scale: [1, 1.035, 1] }}
              transition={{ duration: 4, repeat: Infinity, ease: "easeInOut" }}
              className="h-full w-full rounded-full"
              style={{
                background: "repeating-radial-gradient(circle at 50% 50%, #1E1538 0 34px, #0A0614 34px 68px)",
              }}
            />
          </motion.div>
        </div>

        {/* The page sits under the stage and shows through the keyhole window */}
        <motion.div ref={unRef} style={childrenStyle} className={done ? "relative z-0 isolate" : "absolute inset-0 z-0 isolate [scrollbar-width:none]"}>{children}</motion.div>

        {/* The stage: corridor, keyhole window, cloud doorway. Same framing as the full-screen image. */}
        <svg
          viewBox="0 0 1080 1920"
          preserveAspectRatio="xMidYMid slice"
          className={`pointer-events-none absolute inset-0 w-full ${done ? "hidden" : "h-full"}`}
          aria-hidden="true"
        >
          <defs>
            <mask id="kh-window" maskUnits="userSpaceOnUse" x="0" y="0" width="1080" height="1920">
              <rect width="1080" height="1920" fill="black" />
              <motion.g style={keyStyle}>
                <circle cx={KEY_HEAD.cx} cy={KEY_HEAD.cy} r={KEY_HEAD.r} fill="white" />
                <path d={KEY_STEM} fill="white" />
              </motion.g>
            </mask>
            <mask id="un-window" maskUnits="userSpaceOnUse" x="0" y="0" width="1080" height="1920">
              <rect width="1080" height="1920" fill="white" />
              <filter id="un-feather" x="-20%" y="-20%" width="140%" height="140%">
                <feGaussianBlur stdDeviation="8" />
              </filter>
              <motion.g style={holeStyle} filter="url(#un-feather)">
                <circle cx={KEY_HEAD.cx} cy={KEY_HEAD.cy} r={KEY_HEAD.r} fill="black" />
                <path d={KEY_STEM} fill="black" />
              </motion.g>
            </mask>
            {/* Smoke: soft, low-contrast cloud billows. No displacement, so it reads as vapour rather than a map. */}
            <filter id="smoke-swirl" x="0" y="0" width="1080" height="1920" filterUnits="userSpaceOnUse">
              <feTurbulence type="fractalNoise" baseFrequency="0.0022 0.0032" numOctaves="4" seed="5">
              </feTurbulence>
              <feGaussianBlur stdDeviation="22" />
              <feColorMatrix type="matrix" values="0 0 0 0 0.8  0 0 0 0 0.74  0 0 0 0 0.92  0 0 0 1.6 -0.55" />
            </filter>
          </defs>

          <g mask="url(#un-window)">
          <g>
            {/* Dark rim around the keyhole, under the window */}
            <motion.g style={keyStyle} fill="#05030A">
              <circle cx={RIM_HEAD.cx} cy={RIM_HEAD.cy} r={RIM_HEAD.r} />
              <path d={RIM_STEM} />
            </motion.g>

            {/* The corridor, full-frame, seen through the keyhole window */}
            {/* A plain SVG image, not a foreignObject: iOS Safari does not apply SVG masks to HTML inside foreignObject,
                which left the whole corridor (the roof) showing on phones instead of only the keyhole. */}
            <g mask="url(#kh-window)">
              <motion.g style={corridorSvgStyle}>
                <image href="/blue-pill/corridor.jpg" x="0" y="0" width="1080" height="1920" preserveAspectRatio="xMidYMid slice" />
              </motion.g>
            </g>

            {/* The cloud, sitting in the far doorway */}
            {/* Smoke: darkens the whole doorway view as the camera moves into the cloud */}
            <motion.rect width="1080" height="1920" fill="#3A2658" style={{ opacity: smokeOpacity }} />
            <motion.rect width="1080" height="1920" fill="#3A2658" style={{ opacity: solidOpacity }} />
            <motion.rect width="1080" height="1920" filter="url(#smoke-swirl)" style={{ opacity: cloudFx }} />
          </g>
          </g>

        </svg>


        {/* Title above the keyhole */}
        <motion.div
          style={{ opacity: titleOpacity }}
          className="pointer-events-none absolute inset-x-0 top-[9vh] flex flex-col items-center text-center"
        >
          <span className="font-sans text-[clamp(0.8rem,1.4vw,1.1rem)] font-black uppercase tracking-[0.4em] text-[#EDEAF5]">
            Beyond
          </span>
          <span
            className="inline-block px-[0.06em] py-[0.14em] font-serif font-black italic leading-[1] text-[clamp(3.5rem,10vw,10rem)] tracking-[-0.03em]"
            style={{
              backgroundImage: "linear-gradient(180deg, #FFFFFF 0%, #E4E8F4 45%, #B3BBD8 62%, #FFFFFF 100%)",
              WebkitBackgroundClip: "text",
              backgroundClip: "text",
              color: "transparent",
              filter: "drop-shadow(0 4px 18px rgba(20,10,40,0.6))",
            }}
          >
            experiential
          </span>
        </motion.div>

        <motion.span
          style={{ opacity: titleOpacity }}
          className="pointer-events-none absolute inset-x-0 bottom-10 text-center font-sans text-[13px] font-bold italic text-[#EDEAF5]"
        >
          Scroll
        </motion.span>

      </div>
    </div>
  );
}
