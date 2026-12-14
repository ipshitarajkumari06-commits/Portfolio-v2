"use client";
// The agent loop as a clean flow: five report tiles feed the lead reviewer, which hands one list to You.
// Design inspiration sends its brief to design review. Lines are straight runs with rounded elbows and arrows show direction.
// Hover or focus previews a part; click or Enter pins it.
import { useState } from "react";
import { useReducedMotion } from "framer-motion";

const MONO = "ui-monospace, SFMono-Regular, Menlo, monospace";
const CYAN = "#5CE1E6";
const EDGE = "rgba(92,225,230,0.45)";
const INK = "rgba(230,251,252,0.96)";
const SUB = "rgba(230,251,252,0.72)";
const BUTTER = "#F4D35E";
const PANEL = "#04090F";
const TILE = "rgba(8,24,34,0.92)";

const AGENTS = [
  { t: "Copy stress test", d: "Strategy, flow, grammar", detail: "Checks the copy for strategy, flow, narrative, grammar, visual language and repetition, then proposes exact fixes." },
  { t: "Design review", d: "Palette, type, motion", detail: "Compares the code with the design rules: palette, type, layout, motion and the checks before a change ships." },
  { t: "Design inspiration", d: "Outside references", detail: "Looks at well-made sites for ideas, flags dated sections, and hands a brief to design review. It only reads." },
  { t: "Site health", d: "Type check, git, drift", detail: "Runs the type check, reads the git state, and checks that agent and skill files still match the code." },
  { t: "Live-site checks", d: "Console, images, access", detail: "Opens each page in the browser and checks loading, console errors, broken images, phone-width overflow and access." },
];

const LEAD_DETAIL = "Combines all five reports into one list, removes duplicates and flags conflicts. It reads files only.";
const YOU_DETAIL = "You approve, skip or hold each item. Nothing changes until you say yes.";
const IDLE_DETAIL = "Hover or tap an agent, the lead reviewer or you to see what it does.";

const STEP_LIST = [
  { t: "Check the work", d: "Design inspiration hands a brief to design review. Each agent writes a report, and none changes a file.", human: false },
  { t: "Combine the reports", d: "It removes duplicates, marks conflicts, and returns one list.", human: false },
  { t: "Approve, skip or hold each item", d: "Nothing changes until you say yes.", human: true },
  { t: "Make approved changes", d: "Only the items you approved are changed.", human: false },
];

// Flow layout, in SVG units. Five report tiles sit in one row under the lead reviewer.
const W = 800, H = 500;
const TW = 138, TH = 80, TY = 196;           // report tile width, height and top
const TX = [88, 238, 388, 538, 688];          // tile centres, left to right
const HUB = { x: 280, y: 40, w: 220, h: 60 }; // lead reviewer
const BUS = 130;                               // horizontal bus that gathers the reports
const YOU = { x: 270, y: 380, w: 240, h: 72 }; // approval console
const SIDE_X = 778;                            // right-hand route from the lead reviewer to you

type Sel = number | "lead" | "you";
type P = { x: number; y: number };

// Straight runs joined by rounded elbows.
const route = (list: P[], r = 14) => {
  let d = `M ${list[0].x} ${list[0].y}`;
  for (let i = 1; i < list.length - 1; i++) {
    const p0 = list[i - 1], p1 = list[i], p2 = list[i + 1];
    const l1 = Math.hypot(p1.x - p0.x, p1.y - p0.y) || 1;
    const l2 = Math.hypot(p2.x - p1.x, p2.y - p1.y) || 1;
    const k = Math.min(r, l1 / 2, l2 / 2);
    const a = { x: p1.x - ((p1.x - p0.x) / l1) * k, y: p1.y - ((p1.y - p0.y) / l1) * k };
    const b = { x: p1.x + ((p2.x - p1.x) / l2) * k, y: p1.y + ((p2.y - p1.y) / l2) * k };
    d += ` L ${a.x} ${a.y} Q ${p1.x} ${p1.y} ${b.x} ${b.y}`;
  }
  const last = list[list.length - 1];
  return `${d} L ${last.x} ${last.y}`;
};

function Slab({ x, y, w, h, rx = 12, fill, stroke, strokeWidth = 1.2 }: { x: number; y: number; w: number; h: number; rx?: number; fill: string; stroke: string; strokeWidth?: number }) {
  return (
    <g>
      <rect x={x} y={y + 9} width={w} height={h} rx={rx} fill="#02060A" opacity="0.8" />
      <rect x={x} y={y + 6} width={w} height={h} rx={rx} fill="#0B1F2B" stroke={stroke} strokeWidth={strokeWidth} />
      <rect x={x} y={y} width={w} height={h} rx={rx} fill={fill} stroke={stroke} strokeWidth={strokeWidth} />
      <rect x={x + 6} y={y + 6} width={w - 12} height={h - 12} rx={Math.max(rx - 6, 4)} fill="none" stroke="rgba(255,255,255,0.12)" strokeWidth="1" />
      <line x1={x + rx} y1={y + 1} x2={x + w - rx} y2={y + 1} stroke="rgba(255,255,255,0.22)" strokeWidth="1" />
    </g>
  );
}

function Pulse({ d, color, delay, dur = 3.6 }: { d: string; color: string; delay: number; dur?: number }) {
  return (
    <circle r="3.2" fill={color}>
      <animateMotion dur={`${dur}s`} begin={`${delay}s`} repeatCount="indefinite" path={d} />
      <animate attributeName="opacity" values="0;1;1;0" keyTimes="0;0.1;0.9;1" dur={`${dur}s`} begin={`${delay}s`} repeatCount="indefinite" />
    </circle>
  );
}

export default function AgentDiagram() {
  const [hover, setHover] = useState<Sel | null>(null);
  const [pinned, setPinned] = useState<Sel | null>(null);
  const [focus, setFocus] = useState<Sel | null>(null);
  const reduce = useReducedMotion();
  const fade = reduce ? "none" : "opacity 200ms";
  const sel: Sel | null = pinned ?? hover;

  const agentLit = (i: number) => sel === null || sel === i || sel === "lead";
  const handoffLit = sel === null || sel === 1 || sel === 2 || sel === "lead";
  const youLit = sel === null || sel === "you" || sel === "lead";
  const leadLit = sel === null || sel === "lead" || typeof sel === "number" || sel === "you";

  const detail = sel === null ? IDLE_DETAIL : sel === "lead" ? LEAD_DETAIL : sel === "you" ? YOU_DETAIL : AGENTS[sel].detail;
  const title = sel === null ? "" : sel === "lead" ? "Lead reviewer" : sel === "you" ? "Human" : AGENTS[sel].t;

  const toggle = (s: Sel) => setPinned((p) => (p === s ? null : s));
  const onKey = (s: Sel) => (e: React.KeyboardEvent) => {
    if (e.key === "Enter" || e.key === " ") {
      e.preventDefault();
      toggle(s);
    }
  };
  const interactive = (s: Sel) => ({
    role: "button" as const,
    tabIndex: 0,
    "aria-pressed": pinned === s,
    onClick: () => toggle(s),
    onKeyDown: onKey(s),
    onMouseEnter: () => setHover(s),
    onMouseLeave: () => setHover(null),
    onFocus: () => { setHover(s); setFocus(s); },
    onBlur: () => { setHover(null); setFocus(null); },
    style: { cursor: "pointer", transition: fade },
  });

  const inspiration = TX[2], designReview = TX[1];
  const briefPath = route([{ x: inspiration, y: TY + TH }, { x: inspiration, y: 312 }, { x: designReview, y: 312 }, { x: designReview, y: TY + TH + 2 }]);
  const youPath = route([{ x: HUB.x + HUB.w, y: HUB.y + HUB.h / 2 }, { x: SIDE_X, y: HUB.y + HUB.h / 2 }, { x: SIDE_X, y: YOU.y + YOU.h / 2 }, { x: YOU.x + YOU.w, y: YOU.y + YOU.h / 2 }]);
  const hubX = HUB.x + HUB.w / 2;

  return (
    <div>
      <div className="w-full min-w-0 overflow-x-auto">
      <svg viewBox={`0 0 ${W} ${H}`} role="group" aria-label="Agent loop as a flow: five review agents each send a report to the lead reviewer, which combines them into one list. Design inspiration hands its brief to design review. A human approves, skip or hold each item. Nothing changes until you say yes." className="mx-auto h-auto w-full max-w-[800px]" style={{ minWidth: 640, fontFamily: "var(--font-body), ui-sans-serif, system-ui" }}>
        <defs>
          <linearGradient id="keyFace" x1="0" y1="0" x2="0" y2="1">
            <stop offset="0" stopColor="rgba(34,70,86,0.96)" />
            <stop offset="1" stopColor="rgba(8,22,32,0.96)" />
          </linearGradient>
          <linearGradient id="keyFaceWarm" x1="0" y1="0" x2="0" y2="1">
            <stop offset="0" stopColor="rgba(244,211,94,0.28)" />
            <stop offset="1" stopColor="rgba(120,96,30,0.22)" />
          </linearGradient>
          <filter id="glow" x="-50%" y="-50%" width="200%" height="200%">
            <feGaussianBlur stdDeviation="2" result="blur" />
            <feMerge><feMergeNode in="blur" /><feMergeNode in="SourceGraphic" /></feMerge>
          </filter>
          <marker id="ag-arrow-c" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="7" markerHeight="7" orient="auto-start-reverse">
            <path d="M 0 0 L 10 5 L 0 10 z" fill={CYAN} />
          </marker>
          <marker id="ag-arrow-b" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="7" markerHeight="7" orient="auto-start-reverse">
            <path d="M 0 0 L 10 5 L 0 10 z" fill={BUTTER} />
          </marker>
        </defs>

        {/* Reports: each tile drops to the bus, the bus runs to the lead reviewer */}
        <g opacity={sel === null || typeof sel === "number" || sel === "lead" ? 1 : 0.6} style={{ transition: fade }}>
          {TX.map((cx, i) => (
            <path key={`drop-${i}`} d={`M ${cx} ${TY} L ${cx} ${BUS}`} fill="none" stroke={CYAN} strokeWidth="1.5" opacity={agentLit(i) ? 1 : 0.3} />
          ))}
          <path d={`M ${TX[0]} ${BUS} L ${TX[4]} ${BUS}`} fill="none" stroke={CYAN} strokeWidth="1.5" opacity={sel === null || sel === "lead" ? 1 : 0.5} />
          <path d={`M ${hubX} ${BUS} L ${hubX} ${HUB.y + HUB.h + 2}`} fill="none" stroke={CYAN} strokeWidth="1.5" markerEnd="url(#ag-arrow-c)" />
          {!reduce && TX.map((cx, i) => (
            <Pulse key={`pulse-${i}`} d={`M ${cx} ${TY} L ${cx} ${BUS} L ${hubX} ${BUS} L ${hubX} ${HUB.y + HUB.h}`} color={CYAN} delay={i * 0.6} />
          ))}
        </g>

        {/* Brief: design inspiration to design review */}
        <g opacity={handoffLit ? 1 : 0.6} style={{ transition: fade }}>
          <path d={briefPath} fill="none" stroke={BUTTER} strokeWidth="1.5" markerEnd="url(#ag-arrow-b)" />
          {!reduce && <Pulse d={briefPath} color={BUTTER} delay={1.2} />}
        </g>

        {/* Lead reviewer to you */}
        <g opacity={youLit ? 1 : 0.6} style={{ transition: fade }}>
          <path d={youPath} fill="none" stroke={BUTTER} strokeWidth="1.5" markerEnd="url(#ag-arrow-b)" />
          {!reduce && <Pulse d={youPath} color={BUTTER} delay={2.4} />}
        </g>

        {/* Lead reviewer */}
        <g {...interactive("lead")} aria-label="Lead reviewer: combines the five reports into one list. Duplicates removed, conflicts flagged." opacity={leadLit ? 1 : 0.6}>
          <Slab x={HUB.x} y={HUB.y} w={HUB.w} h={HUB.h} rx={12} fill="url(#keyFace)" stroke={CYAN} strokeWidth={pinned === "lead" ? 2.4 : 1.2} />
          {focus === "lead" && <rect x={HUB.x - 8} y={HUB.y - 8} width={HUB.w + 16} height={HUB.h + 16} rx={14} fill="none" stroke={BUTTER} strokeWidth="2" strokeDasharray="4 3" />}
          <text x={hubX} y={HUB.y + 26} textAnchor="middle" fontSize="16" fontWeight="600" fill={INK}>Lead reviewer</text>
          <text x={hubX} y={HUB.y + 46} textAnchor="middle" fontFamily={MONO} fontSize="11" letterSpacing="1.5" fill={CYAN}>ONE LIST</text>
        </g>

        {/* Report tiles */}
        {AGENTS.map((a, i) => {
          const cx = TX[i];
          const x = cx - TW / 2;
          return (
            <g key={a.t} {...interactive(i)} aria-label={`Agent ${i + 1}: ${a.t}. ${a.detail}`} opacity={agentLit(i) ? 1 : 0.6}>
              <Slab x={x} y={TY} w={TW} h={TH} rx={12} fill="url(#keyFace)" stroke={EDGE} strokeWidth={pinned === i ? 2.4 : 1.2} />
              {focus === i && <rect x={x - 6} y={TY - 6} width={TW + 12} height={TH + 12} rx={13} fill="none" stroke={BUTTER} strokeWidth="2" strokeDasharray="4 3" />}
              <circle cx={x + 14} cy={TY + 14} r="9" fill={CYAN} />
              <text x={x + 14} y={TY + 18} textAnchor="middle" fontFamily={MONO} fontSize="11" fontWeight="700" fill={PANEL}>{i + 1}</text>
              <text x={cx} y={TY + 46} textAnchor="middle" fontSize="13" fontWeight="600" fill={INK}>{a.t}</text>
              <text x={cx} y={TY + 64} textAnchor="middle" fontSize="11" fill={SUB}>{a.d}</text>
            </g>
          );
        })}

        {/* Human: approval console */}
        <g {...interactive("you")} aria-label="Human: approve, skip or hold each item. Nothing changes until you say yes." opacity={youLit ? 1 : 0.6}>
          <Slab x={YOU.x} y={YOU.y} w={YOU.w} h={YOU.h} rx={12} fill="url(#keyFaceWarm)" stroke={BUTTER} strokeWidth={pinned === "you" ? 2.4 : 1.4} />
          {focus === "you" && <rect x={YOU.x - 8} y={YOU.y - 8} width={YOU.w + 16} height={YOU.h + 16} rx={14} fill="none" stroke={BUTTER} strokeWidth="2" strokeDasharray="4 3" />}
          <text x={YOU.x + YOU.w / 2} y={YOU.y + 22} textAnchor="middle" fontFamily={MONO} fontSize="11" letterSpacing="2" fill={BUTTER}>HUMAN</text>
          <text x={YOU.x + YOU.w / 2} y={YOU.y + 44} textAnchor="middle" fontSize="17" fontWeight="600" fill={BUTTER}>Approve, skip or hold</text>
          <text x={YOU.x + YOU.w / 2} y={YOU.y + 62} textAnchor="middle" fontSize="12" fill={SUB}>Each item, one at a time</text>
        </g>
      </svg>
      </div>

      <p className="mt-3 flex flex-wrap gap-x-5 gap-y-1 font-mono text-[11px] uppercase tracking-[0.12em]">
        <span style={{ color: CYAN }}>— Reports (cyan)</span>
        <span style={{ color: BUTTER }}>— Brief (3 → 2) and the one list to you</span>
      </p>

      <div className="mt-4 min-h-[4.5rem] rounded-2xl border p-6 font-sans text-base leading-relaxed text-justify" style={{ borderColor: "rgba(92,225,230,0.3)", background: PANEL }}>
        {title && <p className="mb-1 font-mono text-[10px] font-semibold uppercase tracking-[0.2em] opacity-70" style={{ color: CYAN }}>{title}{pinned !== null ? " · pinned, select again to clear" : ""}</p>}
        <p className="opacity-85">{detail}</p>
      </div>

      <details className="mt-6">
        <summary className="cursor-pointer font-sans text-sm underline underline-offset-4" style={{ color: CYAN }}>Read the agent loop as a list</summary>
        <ol className="mt-4 grid gap-3">
          {STEP_LIST.map((s, i) => (
            <li key={s.t} className="rounded-md border px-4 py-3" style={{ borderColor: s.human ? BUTTER : "rgba(251,246,234,0.35)", background: s.human ? "rgba(244,211,94,0.08)" : "transparent" }}>
              <p className="font-mono text-[10px] font-semibold uppercase tracking-[0.2em] opacity-70" style={{ color: s.human ? BUTTER : "#FBF6EA" }}>
                {String(i + 1).padStart(2, "0")} · {s.t}
              </p>
              <p className="mt-1 font-sans text-base leading-relaxed text-justify opacity-85">{s.d}</p>
            </li>
          ))}
        </ol>
      </details>
    </div>
  );
}
