"use client";

import { useEffect, useRef } from "react";

// Background for the Thinking with Machines section. Symmetric HUD composition: a soft central glow, fine
// horizontal scan lines that fade toward the edges, two dial gauges, orthogonal circuit traces with energy pulses,
// and a thin scan line. Pure SVG with SMIL, no JavaScript.
const CYAN = "#5CE1E6";

// Traces mirror each other around the centre line (x = 600) and end on a terminal node.
const LEFT_TRACES = ["M120 260 H300 L340 300 H470", "M120 520 H250 L290 560 H470", "M120 700 H420"];

function mirror(d: string) {
  // flip x around 600 for the right-hand side
  return d.replace(/([MLHV])\s*(\d+)/g, (_, cmd, n) => (cmd === "V" ? `${cmd}${n}` : `${cmd}${1200 - Number(n)}`));
}

const NODES_LEFT: [number, number][] = [[120, 260], [120, 520], [120, 700], [470, 300], [470, 560], [420, 700]];

export default function MachineBackdrop({ className = "" }: { className?: string }) {
  const svgRef = useRef<SVGSVGElement>(null);

  // The SMIL animations run whether or not the backdrop is on screen, so pause them while it's scrolled away.
  useEffect(() => {
    const svg = svgRef.current;
    if (!svg || typeof IntersectionObserver === "undefined") return;
    const io = new IntersectionObserver(([entry]) => {
      if (entry.isIntersecting) svg.unpauseAnimations();
      else svg.pauseAnimations();
    });
    io.observe(svg);
    return () => io.disconnect();
  }, []);

  return (
    <svg ref={svgRef} viewBox="0 0 1200 900" preserveAspectRatio="xMidYMid slice" aria-hidden="true" className={`pointer-events-none ${className}`}>
      <defs>
        <pattern id="mb-scan" width="1200" height="6" patternUnits="userSpaceOnUse">
          <rect width="1200" height="1" fill={CYAN} />
        </pattern>
        <radialGradient id="mb-glow" cx="50%" cy="50%" r="50%">
          <stop offset="0" stopColor={CYAN} stopOpacity="0.16" />
          <stop offset="1" stopColor={CYAN} stopOpacity="0" />
        </radialGradient>
        <radialGradient id="mb-mask-g" cx="50%" cy="50%" r="50%">
          <stop offset="0.35" stopColor="#fff" stopOpacity="1" />
          <stop offset="1" stopColor="#fff" stopOpacity="0" />
        </radialGradient>
        <mask id="mb-mask">
          <rect width="1200" height="900" fill="url(#mb-mask-g)" />
        </mask>
      </defs>

      {/* central glow */}
      <ellipse cx="600" cy="450" rx="620" ry="420" fill="url(#mb-glow)" />

      {/* fine horizontal scan lines, faded toward the edges */}
      <rect width="1200" height="900" fill="url(#mb-scan)" mask="url(#mb-mask)" opacity="0.22" />

      {/* dial gauges at both sides */}
      {[120, 1080].map((cx) => (
        <g key={cx} fill="none" stroke={CYAN} vectorEffect="non-scaling-stroke">
          <circle cx={cx} cy="450" r="120" strokeOpacity="0.35" strokeWidth="1" />
          <circle cx={cx} cy="450" r="96" strokeOpacity="0.5" strokeWidth="2" strokeDasharray="180 420">
            <animateTransform attributeName="transform" type="rotate" from={`0 ${cx} 450`} to={`360 ${cx} 450`} dur="40s" repeatCount="indefinite" />
          </circle>
          {Array.from({ length: 36 }, (_, i) => {
            const a = (i * 10 * Math.PI) / 180;
            const r1 = 120, r2 = i % 3 === 0 ? 108 : 114;
            return <line key={i} x1={cx + Math.cos(a) * r1} y1={450 + Math.sin(a) * r1} x2={cx + Math.cos(a) * r2} y2={450 + Math.sin(a) * r2} strokeOpacity="0.6" />;
          })}
          <circle cx={cx} cy="450" r="3" fill={CYAN} stroke="none" />
        </g>
      ))}

      {/* circuit traces, mirrored, with energy pulses */}
      {LEFT_TRACES.flatMap((d, i) =>
        [d, mirror(d)].map((path, k) => (
          <g key={`${i}-${k}`}>
            <path d={path} fill="none" stroke={CYAN} strokeOpacity="0.3" strokeWidth="1.2" />
            <path d={path} fill="none" stroke={CYAN} strokeOpacity="0.95" strokeWidth="2" strokeDasharray="28 900" strokeLinecap="round">
              <animate attributeName="stroke-dashoffset" from="930" to="0" dur={`${5 + i}s`} begin={`${k * 1.5}s`} repeatCount="indefinite" />
            </path>
          </g>
        ))
      )}

      {/* terminal nodes */}
      {NODES_LEFT.flatMap(([x, y], i) =>
        [x, 1200 - x].map((nx) => (
          <rect key={`${nx}-${y}`} x={nx - 4} y={y - 4} width="8" height="8" fill="none" stroke={CYAN} strokeWidth="1.2">
            <animate attributeName="opacity" values="0.25;1;0.25" dur={`${2 + (i % 3)}s`} repeatCount="indefinite" />
          </rect>
        ))
      )}

      {/* thin scan line */}
      <rect x="0" y="-2" width="1200" height="2" fill={CYAN} fillOpacity="0.5">
        <animate attributeName="y" from="-2" to="900" dur="10s" repeatCount="indefinite" />
      </rect>
    </svg>
  );
}
