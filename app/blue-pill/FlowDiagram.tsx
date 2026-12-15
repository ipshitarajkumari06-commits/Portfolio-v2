"use client";

import { useRef } from "react";
import { useInView } from "framer-motion";
import { route } from "./diagramKit";

// The presenter says "Hello, Jonaki", she wakes, listens, and feeds three screens. Only the room is for the client.
const FONT = "var(--font-body), ui-sans-serif, system-ui";

export default function FlowDiagram({ cream, butter }: { cream: string; butter: string }) {
  // The loop runs only while the diagram is on screen, so the greeting plays when the reader gets to it.
  const ref = useRef<HTMLDivElement>(null);
  const inView = useInView(ref, { amount: 0.4 });
  const outputs = [
    { y: 14, title: "THE ROOM", tag: "CLIENT SEES", tagColor: butter, desc: "Figures around her" },
    { y: 96, title: "THE PROPOSAL", tag: "PRESENTERS", tagColor: cream, desc: "Page follows her" },
    { y: 178, title: "THE COCKPIT", tag: "PRESENTERS ONLY", tagColor: cream, desc: "Transcript and answers" },
  ];
  const svg = (
    <svg viewBox="0 0 380 260" role="img" aria-label="A presenter says Hello, Jonaki. She wakes, listens to the pitch, and feeds three screens: the room the client sees, the proposal the presenters follow, and the cockpit only the presenters see" className="w-full">
      <style>{`
        /* One 9-second loop: the greeting appears, Jonaki wakes, then the screens light up in turn. */
        .fd-bubble { animation: fd-bubble 9s ease-in-out infinite; }
        .fd-wake { transform-box: fill-box; transform-origin: center; animation: fd-wake 9s ease-in-out infinite; }
        .fd-halo { animation: fd-halo 9s ease-in-out infinite; }
        .fd-ring { transform-box: fill-box; transform-origin: center; animation: fd-ringpulse 9s ease-out infinite; }
        .fd-line { stroke-dasharray: 1; animation: fd-line 9s ease-in-out infinite; }
        .fd-out { animation: fd-out 9s ease-in-out infinite; }
        @keyframes fd-bubble { 0%, 4% { opacity: 0; transform: translateY(4px); } 12%, 26% { opacity: 1; transform: translateY(0); } 34%, 100% { opacity: 0; transform: translateY(-2px); } }
        @keyframes fd-wake { 0%, 26% { transform: scale(0.85); opacity: 0.55; } 36% { transform: scale(1.25); opacity: 1; } 44%, 100% { transform: scale(1); opacity: 1; } }
        @keyframes fd-halo { 0%, 26% { opacity: 0.15; } 36%, 100% { opacity: 1; } }
        @keyframes fd-ringpulse { 0%, 28% { opacity: 0; transform: scale(0.8); } 32% { opacity: 0.9; } 46% { opacity: 0; transform: scale(1.9); } 100% { opacity: 0; } }
        @keyframes fd-line { 0%, 36% { stroke-dashoffset: 1; } 56%, 84% { stroke-dashoffset: 0; } 100% { stroke-dashoffset: -1; } }
        @keyframes fd-out { 0%, 50% { opacity: 0.6; } 56% { opacity: 1; } 68%, 100% { opacity: 0.6; } }
        [data-live="false"] * { animation-play-state: paused !important; }
        @media (prefers-reduced-motion: reduce) { .fd-bubble, .fd-wake, .fd-halo, .fd-ring, .fd-line, .fd-out { animation: none !important; } .fd-bubble, .fd-halo { opacity: 1; } }
      `}</style>
      <defs>
        <radialGradient id="fd-glow" cx="50%" cy="50%" r="50%">
          <stop offset="0%" stopColor={butter} stopOpacity="0.5" />
          <stop offset="100%" stopColor={butter} stopOpacity="0" />
        </radialGradient>
        <marker id="fd-arrow" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="6" markerHeight="6" orient="auto-start-reverse">
          <path d="M0 0 L10 5 L0 10 z" fill={butter} />
        </marker>
      </defs>

      {/* The greeting */}
      <g className="fd-bubble">
        <rect x="8" y="34" width="134" height="30" rx="15" fill={butter} />
        <path d="M30 63 L 40 73 L 46 63 z" fill={butter} />
        <text x="75" y="54" textAnchor="middle" fontFamily={FONT} fontSize="13" fontWeight="600" fill="#0F1B33">Hello, Jonaki</text>
      </g>

      {/* The pitch: the speaker's voice goes in */}
      <rect x="6" y="100" width="88" height="60" rx="6" fill="none" stroke={cream} strokeOpacity="0.5" strokeWidth="1.2" />
      <text x="50" y="124" textAnchor="middle" fontFamily={FONT} fontSize="10" letterSpacing="1" fill={cream}>THE PITCH</text>
      <text x="50" y="144" textAnchor="middle" fontFamily={FONT} fontSize="9" letterSpacing="0.5" fill={cream} fillOpacity="0.7">LIVE SPEECH</text>
      <path d="M96 130 L 118 130" pathLength={1} fill="none" stroke={butter} strokeWidth="1.5" markerEnd="url(#fd-arrow)" className="fd-line" />

      {/* Jonaki: wakes when called, then listens and answers */}
      <circle cx="140" cy="130" r="48" fill="url(#fd-glow)" className="fd-halo" />
      <circle cx="140" cy="130" r="20" fill="none" stroke={butter} strokeOpacity="0.6" className="fd-ring" />
      <circle cx="140" cy="130" r="18" fill={butter} className="fd-wake" />
      <text x="140" y="168" textAnchor="middle" fontFamily={FONT} fontSize="11" letterSpacing="2" fill={cream}>JONAKI</text>

      {/* Three outputs, each lit in turn */}
      {outputs.map((o, i) => (
        <g key={o.title}>
          <path d={route([{ x: 158, y: 130 }, { x: 186, y: 130 }, { x: 186, y: o.y + 28 }, { x: 214, y: o.y + 28 }], 12)} pathLength={1} fill="none" stroke={butter} strokeOpacity="0.8" strokeWidth="1.3" markerEnd="url(#fd-arrow)" className="fd-line" style={{ animationDelay: `${i * 0.25}s` }} />
          <rect x="218" y={o.y} width="156" height="56" rx="6" fill="none" stroke={o.tagColor} strokeWidth="1.2" className="fd-out" style={{ animationDelay: `${i * 0.6}s` }} />
          <text x="232" y={o.y + 20} fontFamily={FONT} fontSize="12" letterSpacing="1.5" fill={cream}>{o.title}</text>
          <text x="232" y={o.y + 34} fontFamily={FONT} fontSize="10.5" fill={cream} fillOpacity="0.75">{o.desc}</text>
          <text x="232" y={o.y + 48} fontFamily={FONT} fontSize="10" letterSpacing="1" fill={o.tagColor}>{o.tag}</text>
        </g>
      ))}
    </svg>
  );

  // Phone: the same flow stacked vertically, with larger type than the scaled-down SVG allows.
  const cardStyle = { borderColor: "rgba(251,246,234,0.35)" };
  return (
    <div ref={ref} data-live={inView ? "true" : "false"} className="w-full">
      <div className="hidden lg:block">{svg}</div>
      <div className="flex flex-col items-stretch gap-3 font-sans lg:hidden" role="img" aria-label="A presenter says Hello, Jonaki. Jonaki listens to the pitch and feeds three screens: the room the client sees, the proposal the presenters follow, and the cockpit only the presenters see">
        <div className="mx-auto rounded-full px-5 py-2 text-[15px] font-semibold" style={{ background: butter, color: "#0F1B33" }}>“Hello, Jonaki”</div>
        <div className="mx-auto w-[70%] rounded-md border px-4 py-3 text-center" style={cardStyle}>
          <div className="text-[13px] font-semibold uppercase tracking-[0.12em]" style={{ color: cream }}>The pitch</div>
          <div className="mt-1 text-[13px] opacity-70" style={{ color: cream }}>Live speech</div>
        </div>
        <div className="mx-auto text-center text-[18px] leading-none" style={{ color: butter }}>↓</div>
        <div className="mx-auto flex flex-col items-center">
          {/* Same orb as the desktop diagram: glow, pulsing ring and core, with the same timing. */}
          <div className="relative h-24 w-24">
            <div className="fd-halo absolute inset-0 rounded-full" style={{ background: `radial-gradient(circle, ${butter}80 0%, ${butter}00 100%)` }} />
            <div className="absolute inset-0 flex items-center justify-center">
              <div className="fd-ring absolute h-10 w-10 rounded-full border" style={{ borderColor: `${butter}99` }} />
              <div className="fd-wake h-9 w-9 rounded-full" style={{ background: butter }} />
            </div>
          </div>
          <div className="mt-2 text-[13px] font-semibold uppercase tracking-[0.18em]" style={{ color: cream }}>Jonaki</div>
        </div>
        <div className="mx-auto text-center text-[18px] leading-none" style={{ color: butter }}>↓</div>
        {[
          { title: "The room", desc: "Figures around her", tag: "Client sees", color: butter },
          { title: "The proposal", desc: "Page follows her", tag: "Presenters", color: cream },
          { title: "The cockpit", desc: "Transcript and answers", tag: "Presenters only", color: cream },
        ].map((o) => (
          <div key={o.title} className="rounded-md border px-4 py-3" style={{ borderColor: o.color, opacity: 1 }}>
            <div className="text-[15px] font-semibold uppercase tracking-[0.12em]" style={{ color: cream }}>{o.title}</div>
            <div className="mt-1 text-[14px] opacity-80" style={{ color: cream }}>{o.desc}</div>
            <div className="mt-1 text-[12px] font-semibold uppercase tracking-[0.14em]" style={{ color: o.color }}>{o.tag}</div>
          </div>
        ))}
      </div>
    </div>
  );
}
