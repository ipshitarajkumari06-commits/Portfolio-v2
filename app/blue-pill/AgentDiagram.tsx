"use client";
// The agent loop: five review agents report to the lead reviewer, which returns one list to you.
// Design review and design inspiration are linked: inspiration hands its brief to design review.
// Nothing changes until you say yes. The list below is the same steps as text, for screen readers.
const FONT = "ui-sans-serif, system-ui";
const CYAN = "#5CE1E6";
const EDGE = "rgba(92,225,230,0.45)";
const INK = "rgba(251,246,234,0.95)";
const SUB = "rgba(251,246,234,0.7)";
const BUTTER = "#F4D35E";
const CORAL = "#F4A58E";

const AGENTS = [
  { t: "Copy stress test", d: "Strategy, flow, grammar, repetition" },
  { t: "Design review", d: "Palette, type, motion, rules" },
  { t: "Design inspiration", d: "Outside references, dated sections" },
  { t: "Site health", d: "Type check, git, file drift" },
  { t: "Live-site checks", d: "Console, images, overflow, access" },
];

const STEP_LIST = [
  { t: "Five agents check the work", d: "Design inspiration hands a brief to design review. Each agent writes a report, and none changes a file." },
  { t: "The lead reviewer combines the reports", d: "It removes duplicates, marks conflicts, and returns one list." },
  { t: "You approve, skip or hold each item", d: "Nothing changes until you say yes.", human: true },
  { t: "Approved changes are made and pushed", d: "Only the items you approved, each in its own commit.", human: false },
];

const ROW = 74;
const BOX_H = 56;
const rowY = (i: number) => 36 + i * ROW;
const cy = (i: number) => rowY(i) + BOX_H / 2;
const MID = (cy(0) + cy(4)) / 2;

export default function AgentDiagram() {
  return (
    <div>
      <svg viewBox="0 0 960 410" role="img" aria-label="Agent loop: five review agents (copy stress test, design review, design inspiration, site health, live-site checks) each send a report to the lead reviewer. Design inspiration hands its brief to design review. The lead reviewer combines the reports into one list for you. Nothing changes until you say yes." className="w-full h-auto">
        <defs>
          <marker id="ag-arrow" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="7" markerHeight="7" orient="auto-start-reverse">
            <path d="M 0 0 L 10 5 L 0 10 z" fill={CYAN} />
          </marker>
          <marker id="ag-arrow-b" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="7" markerHeight="7" orient="auto-start-reverse">
            <path d="M 0 0 L 10 5 L 0 10 z" fill={BUTTER} />
          </marker>
        </defs>

        <text x="40" y="22" fontFamily={FONT} fontSize="13" letterSpacing="1.5" fill={SUB}>AGENTS</text>
        {AGENTS.map((a, i) => (
          <g key={a.t}>
            <rect x="40" y={rowY(i)} width="260" height={BOX_H} rx="10" fill="rgba(92,225,230,0.05)" stroke={EDGE} strokeWidth="1.2" />
            <text x="58" y={rowY(i) + 24} fontFamily={FONT} fontSize="16" fontWeight="600" fill={INK}>{a.t}</text>
            <text x="58" y={rowY(i) + 44} fontFamily={FONT} fontSize="13" fill={SUB}>{a.d}</text>
            <path d={`M 300 ${cy(i)} C 330 ${cy(i)}, 330 ${MID}, 356 ${MID}`} fill="none" stroke={EDGE} strokeWidth="1.4" markerEnd="url(#ag-arrow)" />
          </g>
        ))}
        {/* Handoff: design inspiration (row 2) to design review (row 1) */}
        <line x1="170" y1={rowY(2)} x2="170" y2={rowY(1) + BOX_H} stroke={BUTTER} strokeWidth="1.6" markerEnd="url(#ag-arrow-b)" />

        <text x="360" y={MID - 64} fontFamily={FONT} fontSize="13" letterSpacing="1.5" fill={SUB}>LEAD REVIEWER</text>
        <rect x="360" y={MID - 50} width="260" height="100" rx="12" fill="rgba(92,225,230,0.08)" stroke={CYAN} strokeWidth="1.4" />
        <text x="382" y={MID - 14} fontFamily={FONT} fontSize="19" fontWeight="600" fill={INK}>One list</text>
        <text x="382" y={MID + 12} fontFamily={FONT} fontSize="13" fill={SUB}>Duplicates removed</text>
        <text x="382" y={MID + 30} fontFamily={FONT} fontSize="13" fill={SUB}>Conflicts flagged</text>

        <line x1="620" y1={MID} x2="686" y2={MID} stroke={BUTTER} strokeWidth="1.8" markerEnd="url(#ag-arrow-b)" />

        <text x="690" y={MID - 64} fontFamily={FONT} fontSize="13" letterSpacing="1.5" fill={SUB}>YOU</text>
        <rect x="690" y={MID - 50} width="230" height="100" rx="12" fill="rgba(244,211,94,0.1)" stroke={BUTTER} strokeWidth="1.4" />
        <text x="712" y={MID - 14} fontFamily={FONT} fontSize="18" fontWeight="600" fill={BUTTER}>Approve, skip or hold</text>
        <text x="712" y={MID + 12} fontFamily={FONT} fontSize="13" fill={SUB}>Each item, one at a time</text>

        <text x="390" y={MID + 76} fontFamily={FONT} fontSize="13" fill={SUB}>Reads files only. Runs no commands.</text>
        <text x="805" y={MID + 76} textAnchor="middle" fontFamily={FONT} fontSize="13" fill={CORAL}>Changes only after your yes</text>
      </svg>

      <details className="mt-6">
        <summary className="cursor-pointer font-sans text-sm underline">Read the agent loop as a list</summary>
        <ol className="mt-4 grid gap-3">
          {STEP_LIST.map((s, i) => (
            <li key={s.t} className="rounded-md border px-4 py-3" style={{ borderColor: s.human ? BUTTER : "rgba(251,246,234,0.35)", background: s.human ? "rgba(244,211,94,0.08)" : "transparent" }}>
              <p className="font-sans text-[11px] font-semibold uppercase tracking-[0.14em]" style={{ color: s.human ? BUTTER : "#FBF6EA" }}>
                {String(i + 1).padStart(2, "0")} · {s.t}
              </p>
              <p className="mt-1 font-sans text-sm leading-snug opacity-85">{s.d}</p>
            </li>
          ))}
        </ol>
      </details>
    </div>
  );
}
