"use client";
import { useEffect, useState } from "react";
import { Slab, route as elbow } from "./diagramKit";
// The proposal workflow. Top row: brief, Claude, questions. Below: the yes path on the left,
// the approval chain on the right, and Claude's parts under the yes path. The list below is the
// same steps as text, for screen readers and as a fallback.
const FONT = "var(--font-body), ui-sans-serif, system-ui";
const CARD = "#161D33";
const EDGE = "rgba(251,246,234,0.3)";
const INK = "rgba(251,246,234,0.9)";
const SUB = "rgba(251,246,234,0.65)";
// Warnings and reject labels use the cream ink, so the one butter accent stays for the human steps.
const WARN = "rgba(251,246,234,0.9)";

type Line = { t: string; c?: string };

const STEP_LIST = [
  { t: "Brief in", d: "The client's brief arrives by email.", human: false },
  { t: "Claude checks the brief", d: "If it has questions, Claude drafts them as an email.", human: false },
  { t: "Human reviews the questions", d: "Human edits and sends them. The work waits for the reply. If the client rejects the questions, it stays open until a human says to end.", human: true },
  { t: "Claude drafts the proposal", d: "Version 1, only when the brief has no open questions.", human: false },
  { t: "Human approves the proposal", d: "Nothing moves on without human approval. A reject returns to Claude as a new version. After two rejects in a row at this step, a human brainstorms a fresh direction with Claude. Each step counts its own rejects, and a fresh direction resets both counts. Rejects have no limit; the loop stays open until a human says to end.", human: true },
  { t: "Human gives the creative direction", d: "A visual brief for Claude, when images or video are needed. Claude then runs Nano Banana for images and Higgsfield for video.", human: true },
  { t: "Human approves the spend", d: "Image and video use credits. Spend has a cap. At the cap, generation pauses and finished visuals are kept. A human approves any top-up. If a human declines, generation stays paused, finished visuals are kept, and the work stays open until a human says to end.", human: true },
  { t: "Claude drafts the deck", d: "PowerPoint, from the approved proposal, with images (Nano Banana) and video (Higgsfield) where needed.", human: false },
  { t: "Human approves the deck", d: "The final check, including that the visuals match the approved proposal. A reject redrafts the deck, and any new visuals pass the spend step again. After two rejects in a row, a human brainstorms a fresh angle with Claude, then Claude redrafts. Rejects have no limit.", human: true },
  { t: "Claude drafts the email", d: "The deck goes to the inbox as a draft, labelled by version.", human: false },
  { t: "Human sends it", d: "Human sends it to the client.", human: true },
  { t: "Closed", d: "The work closes when a human says to end, from any step.", human: true },
  { t: "If the client answers", d: "Answers return to Claude, which re-checks the brief. Questions can go back and forth; the loop stays open until a human says to end. With no questions left, the proposal is drafted. Without a reply, a human chases.", human: false },
  { t: "If the client asks for changes", d: "After sending, changes restart the proposal and reset both reject counts. Copy and visuals are redone where they change, the cap carries over, and both approvals run again. Changes have no round limit.", human: false },
];

// Long labels wrap onto extra rows, so no line runs past its box.
function wrapRows(lines: Line[], w: number): Line[] {
  const max = Math.max(8, Math.floor((w - 16) / 6.9));
  return lines.flatMap((l) => {
    const out: string[] = [];
    let cur = "";
    for (const word of l.t.split(" ")) {
      const next = cur ? `${cur} ${word}` : word;
      if (next.length > max && cur) { out.push(cur); cur = word; } else cur = next;
    }
    if (cur) out.push(cur);
    return out.map((t) => ({ t, c: l.c }));
  });
}

function Node({ x, y, w, h, title, lines, human, butter, active }: { x: number; y: number; w: number; h: number; title: string; lines: Line[]; human?: boolean; butter: string; active?: boolean }) {
  const cx = x + w / 2;
  return (
    <g>
      <Slab x={x} y={y} w={w} h={h} rx={12} fill={active ? "#2A3F6B" : CARD} stroke={active ? INK : human ? butter : EDGE} strokeWidth={active ? 3.5 : human ? 1.75 : 1.5} />
      <text x={cx} y={y + 24} textAnchor="middle" fontFamily={FONT} fontSize="16" fontWeight="600" fill={INK}>{title}</text>
      {wrapRows(lines, w).map((l, i) => (
        <text key={i} x={cx} y={y + 44 + i * 17} textAnchor="middle" fontFamily={FONT} fontSize="14" fill={l.c ?? SUB}>{l.t}</text>
      ))}
    </g>
  );
}

type Step = { id: string; t: string };

const STANDARD: Step[] = [
  { id: "brief", t: "The brief arrives by email." },
  { id: "claude", t: "Claude checks it and finds questions." },
  { id: "questions", t: "If there are questions, they come to a human first." },
  { id: "review", t: "Human sends the questions. The work waits, and stays open until a human says to end." },
  { id: "claude", t: "The answers come back to Claude, which re-checks the brief. No questions are left." },
  { id: "proposal", t: "Claude drafts the proposal, version 1." },
  { id: "approve1", t: "Human rejects it. Claude redrafts it after the first reject." },
  { id: "proposal", t: "Claude drafts version 2." },
  { id: "approve1", t: "Human approves the proposal." },
  { id: "direction", t: "If images or video are needed, human sets the creative direction, and Claude brainstorms the brief." },
  { id: "spend", t: "If visuals are needed, human approves the spend cap." },
  { id: "tools", t: "If visuals are needed, Claude runs Nano Banana for images and Higgsfield for video." },
  { id: "approve2", t: "Human approves the deck and visuals." },
  { id: "email", t: "Claude drafts the email, labelled v1." },
  { id: "send", t: "Human sends it to the client." },
  { id: "closed", t: "Closed, when a human says to end. This can happen at any step." },
];

const SCENARIOS: { key: string; label: string; keywords: string[]; note: string; steps: Step[] }[] = [
  { key: "budget", label: "Over budget", keywords: ["budget", "cost", "credit", "top-up", "more money"], note: "The cap runs out, generation pauses, and the work stays open.", steps: [
    { id: "brief", t: "The brief arrives by email." },
    { id: "claude", t: "Claude checks it. No questions." },
    { id: "proposal", t: "Claude drafts the proposal, version 1." },
    { id: "approve1", t: "Human approves the proposal." },
    { id: "direction", t: "Human sets the creative direction." },
    { id: "spend", t: "The spend cap runs out. Generation pauses; finished visuals are kept." },
    { id: "spend", t: "Human declines the top-up. The work stays open until a human says to end." },
  ] },
  { key: "noreply", label: "No reply from the client", keywords: ["no reply", "silent", "ignore", "chase", "no answer"], note: "The work waits for the reply and stays open until a human says to end.", steps: [
    { id: "brief", t: "The brief arrives by email." },
    { id: "claude", t: "Claude checks it and finds questions." },
    { id: "questions", t: "If there are questions, they come to a human first." },
    { id: "review", t: "Human sends the questions. No reply: a human chases." },
    { id: "review", t: "Still no reply. The work stays open until a human says to end." },
  ] },
  { key: "deck-rejects", label: "Deck rejected", keywords: ["deck", "visual"], note: "A deck reject redrafts the deck, and any new visuals pass the spend step again.", steps: [
    { id: "brief", t: "The brief arrives by email." },
    { id: "claude", t: "Claude checks it. No questions." },
    { id: "proposal", t: "Claude drafts the proposal, version 1." },
    { id: "approve1", t: "Human approves the proposal." },
    { id: "direction", t: "Human sets the creative direction." },
    { id: "spend", t: "Human approves the spend cap." },
    { id: "tools", t: "Claude runs Nano Banana and Higgsfield." },
    { id: "approve2", t: "Human rejects the deck. Claude redrafts it after the first reject." },
    { id: "spend", t: "Any new visuals pass the spend step again." },
    { id: "tools", t: "Claude regenerates the visuals." },
    { id: "approve2", t: "Human approves the deck and visuals." },
    { id: "email", t: "Claude drafts the email, labelled v1." },
    { id: "send", t: "Human sends it to the client." },
    { id: "closed", t: "Closed, when a human says to end." },
  ] },
  { key: "proposal-rejects", label: "Two proposal rejects", keywords: ["reject", "proposal"], note: "After two rejects in a row at the proposal, a human brainstorms a fresh direction.", steps: [
    { id: "brief", t: "The brief arrives by email." },
    { id: "claude", t: "Claude checks it. No questions." },
    { id: "proposal", t: "Claude drafts the proposal, version 1." },
    { id: "approve1", t: "Human rejects it. Claude redrafts it after the first reject." },
    { id: "proposal", t: "Claude drafts version 2." },
    { id: "approve1", t: "Human rejects it again (second reject)." },
    { id: "direction", t: "Human brainstorms a fresh direction with Claude, then the brief." },
    { id: "spend", t: "Human approves the spend cap." },
    { id: "tools", t: "Claude runs Nano Banana and Higgsfield." },
    { id: "approve2", t: "Human approves the deck and visuals." },
    { id: "email", t: "Claude drafts the email, labelled v1." },
    { id: "send", t: "Human sends it to the client." },
    { id: "closed", t: "Closed, when a human says to end." },
  ] },
  { key: "changes", label: "Client asks for changes", keywords: ["change", "revision", "after sending", "redo", "edit"], note: "Changes after sending restart the proposal. Copy and visuals are redone where they change.", steps: [
    { id: "brief", t: "The brief arrives by email." },
    { id: "claude", t: "Claude checks it. No questions." },
    { id: "proposal", t: "Claude drafts the proposal, version 1." },
    { id: "approve1", t: "Human approves the proposal." },
    { id: "direction", t: "Human sets the creative direction." },
    { id: "spend", t: "Human approves the spend cap." },
    { id: "tools", t: "Claude runs Nano Banana and Higgsfield." },
    { id: "approve2", t: "Human approves the deck and visuals." },
    { id: "email", t: "Claude drafts the email, labelled v1." },
    { id: "send", t: "Sent. The client asks for changes." },
    { id: "proposal", t: "Changes restart the proposal, and both reject counts reset." },
    { id: "approve1", t: "Human approves the revised proposal." },
    { id: "direction", t: "Copy and visuals that changed are redone." },
    { id: "spend", t: "The cap carries over; a human approves any top-up." },
    { id: "tools", t: "Claude regenerates the changed visuals." },
    { id: "approve2", t: "Human approves the revised deck." },
    { id: "email", t: "Claude drafts the email, labelled v2." },
    { id: "send", t: "Human sends version 2." },
    { id: "closed", t: "Closed, when a human says to end." },
  ] },
  { key: "standard", label: "Standard run", keywords: [], note: "One brief with one proposal reject, from the questions to Closed.", steps: STANDARD },
];

// Match a visitor's situation to a scenario. Whole words only; the first scenario in list order that matches wins.
function matchScenario(text: string): { idx: number; keyword: string } | null {
  const q = text.toLowerCase();
  for (let i = 0; i < SCENARIOS.length; i++) {
    for (const k of SCENARIOS[i].keywords) {
      const re = new RegExp("\\b" + k.replace(/[.*+?^${}()|[\]\\]/g, "\\$&") + "\\b");
      if (re.test(q)) return { idx: i, keyword: k };
    }
  }
  return null;
}

export default function WorkflowDiagram({ cream, butter }: { cream: string; butter: string }) {
  const [scenario, setScenario] = useState(SCENARIOS.length - 1);
  const [situation, setSituation] = useState("");
  const [matched, setMatched] = useState<string | null>(null);
  const [notice, setNotice] = useState<string | null>(null);
  const route = SCENARIOS[scenario].steps;
  const [step, setStep] = useState(-1);
  const [playing, setPlaying] = useState(false);
  const cur = step >= 0 && step < route.length ? route[step].id : "";
  useEffect(() => {
    if (!playing) return;
    const timer = window.setInterval(() => {
      setStep((prev) => {
        if (prev >= route.length - 1) {
          setPlaying(false);
          return prev;
        }
        return prev + 1;
      });
    }, 1100);
    return () => window.clearInterval(timer);
  }, [playing]);
  const finished = step >= route.length - 1;
  const run = (idx: number, label: string | null) => {
    setNotice(null);
    setScenario(idx);
    setMatched(label);
    setStep(0);
    setPlaying(true);
  };
  const submit = (e: React.FormEvent) => {
    e.preventDefault();
    const q = situation.trim();
    if (!q) {
      setNotice("Type a situation first, or pick one below.");
      return;
    }
    const m = matchScenario(q);
    if (!m) {
      run(SCENARIOS.length - 1, null);
      setNotice("No exact match: showing the standard run. Try a word like reject, deck, budget, no reply or change.");
      return;
    }
    run(m.idx, `Matched "${m.keyword}": ${SCENARIOS[m.idx].label}`);
  };
  const skip = () => {
    setPlaying(false);
    setStep(route.length - 1);
  };
  const control = () => {
    if (playing) return setPlaying(false);
    if (step < 0) { setScenario(SCENARIOS.length - 1); setMatched(null); setStep(0); }
    else if (finished) setStep(0);
    setPlaying(true);
  };

  return (
    <div className="w-full">
      <form onSubmit={submit} className="mb-4 grid gap-3 font-sans text-sm">
        <label htmlFor="wf-situation" className="opacity-80">Describe a situation and see how the workflow handles it</label>
        <div className="flex flex-col gap-2 sm:flex-row sm:flex-wrap">
          <input id="wf-situation" value={situation} onChange={(e) => setSituation(e.target.value)} placeholder="e.g. no reply, or the deck is rejected" className="min-w-0 flex-1 rounded-full border bg-transparent px-4 py-2 outline-none" style={{ borderColor: "rgba(251,246,234,0.35)", color: cream }} />
          <button type="submit" className="rounded-full border px-4 py-2" style={{ borderColor: butter, color: butter }}>Run it</button>
        </div>
        {notice && <p role="status" className="text-sm" style={{ color: butter }}>{notice}</p>}
        <div className="flex flex-wrap gap-2">
          {SCENARIOS.map((sc, idx) => (
            <button key={sc.key} type="button" onClick={() => { setSituation(sc.label); run(idx, sc.label); }} className="rounded-full border px-3 py-1 text-xs" style={{ borderColor: "rgba(251,246,234,0.35)" }}>{sc.label}</button>
          ))}
        </div>
      </form>
      <div className="mb-4 flex flex-wrap items-center gap-4 font-sans text-sm">
        <button type="button" onClick={control} className="rounded-full border px-4 py-1.5" style={{ borderColor: butter, color: butter }}>
          {playing ? "Pause" : finished ? "Replay the route" : step < 0 ? "Play the route" : "Resume"}
        </button>
        {step >= 0 && (
          <button type="button" onClick={() => { setPlaying(false); setStep(-1); }} className="underline opacity-75">Reset</button>
        )}
        {step >= 0 && !finished && (
          <button type="button" onClick={skip} className="underline opacity-75">Skip to the end</button>
        )}
        <p aria-live="polite" className="min-h-[2.6em] basis-full leading-snug opacity-85 sm:flex-1 sm:basis-auto">
          {step < 0 ? "Run a situation above, or press play for the standard run." : route[step].t}
          {matched && step >= 0 && <span className="block text-xs opacity-60">{matched}. {SCENARIOS[scenario].note}</span>}
        </p>
      </div>
      <div>
        <svg viewBox="0 0 960 500" role="img" aria-label="Workflow: a brief arrives by email and Claude checks it. If there are questions, Claude drafts them and a human sends them; answers return to Claude and can go back and forth until a human says to end. A client reject also stays open until a human says to end. If there are no questions, Claude drafts the proposal and a human approves it; a reject redrafts it, and after two rejects a human sets a fresh direction. Human gives the creative direction and approve the spend, with a spend cap and top-ups only on approval. Claude runs Nano Banana for images and Higgsfield for video, Claude drafts the deck and a human approves it; a reject redrafts it, and after two rejects a human sets a fresh direction. Claude drafts the email, labelled by version, and a human sends it. Client changes after sending restart the proposal, and the work closes only when a human says to end." className="hidden lg:block lg:mx-auto lg:w-full lg:max-w-[880px]">
          <defs>
            <marker id="wf-arrow" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="6" markerHeight="6" orient="auto-start-reverse">
              <path d="M0 0 L10 5 L0 10 z" fill={INK} />
            </marker>
            <marker id="wf-arrow-red" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="6" markerHeight="6" orient="auto-start-reverse">
              <path d="M0 0 L10 5 L0 10 z" fill={INK} />
            </marker>
            <marker id="wf-arrow-butter" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="6" markerHeight="6" orient="auto-start-reverse">
              <path d="M0 0 L10 5 L0 10 z" fill={butter} />
            </marker>
          </defs>

          {/* Top row: brief, Claude, questions */}
          <Node active={cur === "brief"} x={40} y={16} w={140} h={56} title="Brief in" lines={[{ t: "Client email" }]} butter={butter} />
          <line x1="180" y1="44" x2="240" y2="44" stroke={INK} strokeWidth="1.5" markerEnd="url(#wf-arrow)" />
          <Node active={cur === "claude"} x={240} y={16} w={140} h={56} title="Claude" lines={[{ t: "Checks the brief" }]} butter={butter} />
          <line x1="380" y1="44" x2="440" y2="44" stroke={INK} strokeWidth="1.5" markerEnd="url(#wf-arrow)" />
          <Node active={cur === "questions"} x={440} y={16} w={140} h={56} title="Questions?" lines={[{ t: "In the brief" }]} butter={butter} />

          {/* Yes: left, to a human. No: down, to the proposal */}
          <path d={elbow([{ x: 470, y: 72 }, { x: 470, y: 96 }, { x: 110, y: 96 }, { x: 110, y: 120 }], 12)} fill="none" stroke={INK} strokeWidth="1.5" markerEnd="url(#wf-arrow)" />
          <text x="478" y="92" fontFamily={FONT} fontSize="14" fill={butter}>Yes</text>
          <path d="M 510 72 V 120" fill="none" stroke={INK} strokeWidth="1.5" markerEnd="url(#wf-arrow)" />
          <text x="518" y="100" fontFamily={FONT} fontSize="14" fill={butter}>No</text>

          <Node active={cur === "review"} x={40} y={120} w={140} h={150} title="Human reviews" lines={[{ t: "Send the questions" }, { t: "No reply: a human chases" }, { t: "Stays open until", c: WARN }, { t: "a human says to end", c: WARN }]} human butter={butter} />
          {/* Answers: back up the left edge into the brief, as an email */}
          <path d={elbow([{ x: 40, y: 176 }, { x: 16, y: 176 }, { x: 16, y: 44 }, { x: 40, y: 44 }], 12)} fill="none" stroke={butter} strokeWidth="1.5" strokeDasharray="5 4" markerEnd="url(#wf-arrow-butter)" />
          <text x="10" y="110" textAnchor="middle" fontFamily={FONT} fontSize="12" letterSpacing="1" fill={butter} transform="rotate(-90 10 110)">ANSWERS</text>

          {/* Who does what: left, under the review box */}
          <text x="40" y="306" fontFamily={FONT} fontSize="12" letterSpacing="1.5" fill={SUB}>WHO DOES WHAT</text>
          {[
            { n: "Claude", d: "Reads, drafts, runs tools" },
            { n: "Records", d: "Brief and proposal" },
            { n: "Tools", d: "Images and video" },
            { n: "Human", d: "Approves and sends" },
          ].map((p, i) => (
            <g key={p.n}>
              <line x1="40" y1={326 + i * 52 - 14} x2="180" y2={326 + i * 52 - 14} stroke={EDGE} strokeWidth="1" />
              <text x="40" y={326 + i * 52} fontFamily={FONT} fontSize="15" fontWeight="600" fill={INK}>{p.n}</text>
              <text x="40" y={326 + i * 52 + 18} fontFamily={FONT} fontSize="13" fill={SUB}>{p.d}</text>
            </g>
          ))}

          {/* Column A: the proposal and the direction */}
          <Node active={cur === "proposal"} x={440} y={120} w={140} h={58} title="Claude drafts" lines={[{ t: "Proposal, versioned" }]} butter={butter} />
          <line x1="510" y1="178" x2="510" y2="200" stroke={INK} strokeWidth="1.5" markerEnd="url(#wf-arrow)" />
          <Node active={cur === "approve1"} x={440} y={200} w={140} h={80} title="Human approves" lines={[{ t: "The proposal" }, { t: "Reject: redraft", c: WARN }]} human butter={butter} />
          <line x1="510" y1="280" x2="510" y2="300" stroke={INK} strokeWidth="1.5" markerEnd="url(#wf-arrow)" />
          <Node active={cur === "direction"} x={440} y={300} w={140} h={80} title="Creative direction" lines={[{ t: "Brainstorm → brief" }]} human butter={butter} />
          <line x1="510" y1="380" x2="510" y2="400" stroke={INK} strokeWidth="1.5" markerEnd="url(#wf-arrow)" />
          <Node active={cur === "spend"} x={440} y={400} w={140} h={80} title="Human approves" lines={[{ t: "Spend capped" }, { t: "Top-up: a human approves", c: WARN }]} human butter={butter} />

          {/* Column B: tools, deck, email, send, closed */}
          <line x1="580" y1="440" x2="660" y2="440" stroke={INK} strokeWidth="1.5" markerEnd="url(#wf-arrow)" />
          <Node active={cur === "tools"} x={660} y={400} w={140} h={80} title="Claude runs tools" lines={[{ t: "Nano Banana: images" }, { t: "Higgsfield: video" }]} butter={butter} />
          <line x1="730" y1="400" x2="730" y2="370" stroke={INK} strokeWidth="1.5" markerEnd="url(#wf-arrow)" />
          <Node active={cur === "approve2"} x={660} y={290} w={140} h={80} title="Human approves" lines={[{ t: "Deck and visuals" }, { t: "Reject: redraft", c: WARN }]} human butter={butter} />
          <line x1="730" y1="290" x2="730" y2="258" stroke={INK} strokeWidth="1.5" markerEnd="url(#wf-arrow)" />
          <Node active={cur === "email"} x={660} y={200} w={140} h={58} title="Claude drafts" lines={[{ t: "Labelled v1, v2..." }]} butter={butter} />
          <line x1="730" y1="200" x2="730" y2="178" stroke={INK} strokeWidth="1.5" markerEnd="url(#wf-arrow)" />
          <Node active={cur === "send"} x={660} y={120} w={140} h={58} title="Human sends" lines={[{ t: "To the client" }]} human butter={butter} />
          <line x1="800" y1="149" x2="840" y2="149" stroke={INK} strokeWidth="1.5" markerEnd="url(#wf-arrow)" />
          <Node active={cur === "closed"} x={840} y={120} w={100} h={58} title="Closed" lines={[{ t: "Human says to end" }]} human butter={butter} />
          <path d="M 890 262 V 182" fill="none" stroke={INK} strokeWidth="1.5" strokeDasharray="5 4" markerEnd="url(#wf-arrow)" />
          <text x="890" y="280" textAnchor="middle" fontFamily={FONT} fontSize="12" fill={SUB}>End, from any step</text>

          {/* Rejects. Proposal: first reject redrafts; second goes to a fresh direction */}
          <path d={elbow([{ x: 440, y: 240 }, { x: 420, y: 240 }, { x: 420, y: 148 }, { x: 440, y: 148 }], 12)} fill="none" stroke={INK} strokeWidth="1.5" strokeDasharray="5 4" markerEnd="url(#wf-arrow-red)" />
          <path d={elbow([{ x: 580, y: 240 }, { x: 596, y: 240 }, { x: 596, y: 306 }, { x: 580, y: 306 }], 12)} fill="none" stroke={INK} strokeWidth="1.75" markerEnd="url(#wf-arrow-red)" />
          {/* Deck: first reject re-runs generation through the spend step; second goes to a fresh direction */}
          <path d={elbow([{ x: 660, y: 350 }, { x: 620, y: 350 }, { x: 620, y: 420 }, { x: 580, y: 420 }], 12)} fill="none" stroke={INK} strokeWidth="1.5" strokeDasharray="5 4" markerEnd="url(#wf-arrow-red)" />
          <path d={elbow([{ x: 660, y: 330 }, { x: 612, y: 330 }, { x: 612, y: 322 }, { x: 580, y: 322 }], 12)} fill="none" stroke={INK} strokeWidth="1.75" markerEnd="url(#wf-arrow-red)" />

          {/* Client changes after sending: back to the proposal */}
          <path d={elbow([{ x: 680, y: 176 }, { x: 680, y: 188 }, { x: 612, y: 188 }, { x: 612, y: 148 }, { x: 580, y: 148 }], 12)} fill="none" stroke={INK} strokeWidth="1.5" strokeDasharray="5 4" markerEnd="url(#wf-arrow-red)" />
          <text x="620" y="108" fontFamily={FONT} fontSize="11" letterSpacing="1" fill={WARN}>CLIENT CHANGES, AFTER SENDING</text>

          {/* Declined top-up: paused, kept open */}
          <path d="M 440 420 H 412" fill="none" stroke={INK} strokeWidth="1.5" strokeDasharray="5 4" markerEnd="url(#wf-arrow-red)" />
          <text x="404" y="424" textAnchor="end" fontFamily={FONT} fontSize="12" fill={WARN}>Declined: paused, open</text>
        </svg>
        {/* Phone: one column with the loops kept as side lanes. No sideways scroll. */}
        <svg viewBox="0 0 380 1300" role="img" aria-label="Workflow, one column: brief, Claude check, questions. Yes: a human reviews, and it stays open until a human says to end. No: Claude drafts the proposal and a human approves it; a reject redrafts it, and after two rejects a human sets a fresh direction. Then a human direction, the spend with a spend cap, the tools, the deck approval with the same reject rule, the email, a human sends, and the work closes when a human says to end. Client changes after sending restart the proposal." className="block w-full lg:hidden">
          <defs>
            <marker id="wf-m-arrow" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="6" markerHeight="6" orient="auto-start-reverse">
              <path d="M0 0 L10 5 L0 10 z" fill={INK} />
            </marker>
            <marker id="wf-m-red" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="6" markerHeight="6" orient="auto-start-reverse">
              <path d="M0 0 L10 5 L0 10 z" fill={INK} />
            </marker>
            <marker id="wf-m-butter" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="6" markerHeight="6" orient="auto-start-reverse">
              <path d="M0 0 L10 5 L0 10 z" fill={butter} />
            </marker>
          </defs>

          <Node active={cur === "brief"} x={100} y={16} w={220} h={56} title="Brief in" lines={[{ t: "Client email" }]} butter={butter} />
          <line x1="210" y1="72" x2="210" y2="98" stroke={INK} strokeWidth="1.5" markerEnd="url(#wf-m-arrow)" />
          <Node active={cur === "claude"} x={100} y={98} w={220} h={56} title="Claude" lines={[{ t: "Checks the brief" }]} butter={butter} />
          <line x1="210" y1="154" x2="210" y2="180" stroke={INK} strokeWidth="1.5" markerEnd="url(#wf-m-arrow)" />
          <Node active={cur === "questions"} x={100} y={180} w={220} h={56} title="Questions?" lines={[{ t: "In the brief" }]} butter={butter} />

          {/* Yes: into review. No: down the right lane into the proposal */}
          <line x1="210" y1="236" x2="210" y2="262" stroke={INK} strokeWidth="1.5" markerEnd="url(#wf-m-arrow)" />
          <text x="218" y="254" fontFamily={FONT} fontSize="14" fill={butter}>Yes</text>
          <path d={elbow([{ x: 320, y: 208 }, { x: 340, y: 208 }, { x: 340, y: 420 }, { x: 320, y: 420 }], 12)} fill="none" stroke={INK} strokeWidth="1.5" markerEnd="url(#wf-m-arrow)" />
          <text x="326" y="200" fontFamily={FONT} fontSize="14" fill={butter}>No</text>
          <Node active={cur === "review"} x={100} y={262} w={220} h={116} title="Human reviews" lines={[{ t: "Send the questions" }, { t: "No reply: a human chases" }, { t: "Stays open until", c: WARN }, { t: "a human says to end", c: WARN }]} human butter={butter} />
          {/* Answers: up the left edge into the brief, as an email */}
          <path d={elbow([{ x: 100, y: 300 }, { x: 20, y: 300 }, { x: 20, y: 44 }, { x: 100, y: 44 }], 12)} fill="none" stroke={butter} strokeWidth="1.5" strokeDasharray="5 4" markerEnd="url(#wf-m-butter)" />
          <text x="12" y="170" textAnchor="middle" fontFamily={FONT} fontSize="12" letterSpacing="1" fill={butter} transform="rotate(-90 12 170)">ANSWERS</text>

          <Node active={cur === "proposal"} x={100} y={404} w={220} h={58} title="Claude drafts" lines={[{ t: "Proposal, versioned" }]} butter={butter} />
          <line x1="210" y1="462" x2="210" y2="490" stroke={INK} strokeWidth="1.5" markerEnd="url(#wf-m-arrow)" />
          <Node active={cur === "approve1"} x={100} y={490} w={220} h={80} title="Human approves" lines={[{ t: "The proposal" }, { t: "Reject: redraft", c: WARN }]} human butter={butter} />
          {/* Proposal rejects: first back to the draft, second to a fresh direction */}
          <path d={elbow([{ x: 100, y: 510 }, { x: 64, y: 510 }, { x: 64, y: 433 }, { x: 100, y: 433 }], 12)} fill="none" stroke={INK} strokeWidth="1.5" strokeDasharray="5 4" markerEnd="url(#wf-m-red)" />
          <path d={elbow([{ x: 100, y: 550 }, { x: 56, y: 550 }, { x: 56, y: 638 }, { x: 100, y: 638 }], 12)} fill="none" stroke={INK} strokeWidth="1.75" markerEnd="url(#wf-m-red)" />
          <line x1="210" y1="570" x2="210" y2="598" stroke={INK} strokeWidth="1.5" markerEnd="url(#wf-m-arrow)" />
          <Node active={cur === "direction"} x={100} y={598} w={220} h={80} title="Creative direction" lines={[{ t: "Brainstorm → brief" }]} human butter={butter} />
          <line x1="210" y1="678" x2="210" y2="706" stroke={INK} strokeWidth="1.5" markerEnd="url(#wf-m-arrow)" />
          <Node active={cur === "spend"} x={100} y={706} w={220} h={98} title="Human approves the spend" lines={[{ t: "Spend capped" }, { t: "Top-up: a human approves", c: WARN }, { t: "Decline: paused, open", c: WARN }]} human butter={butter} />
          <line x1="210" y1="804" x2="210" y2="832" stroke={INK} strokeWidth="1.5" markerEnd="url(#wf-m-arrow)" />
          <Node active={cur === "tools"} x={100} y={832} w={220} h={80} title="Claude runs tools" lines={[{ t: "Nano Banana: images" }, { t: "Higgsfield: video" }]} butter={butter} />
          <line x1="210" y1="912" x2="210" y2="940" stroke={INK} strokeWidth="1.5" markerEnd="url(#wf-m-arrow)" />
          <Node active={cur === "approve2"} x={100} y={940} w={220} h={80} title="Human approves the deck" lines={[{ t: "Deck and visuals" }, { t: "Reject: redraft", c: WARN }]} human butter={butter} />
          {/* Deck rejects: first through the spend step again; second to a fresh direction */}
          <path d={elbow([{ x: 100, y: 960 }, { x: 64, y: 960 }, { x: 64, y: 755 }, { x: 100, y: 755 }], 12)} fill="none" stroke={INK} strokeWidth="1.5" strokeDasharray="5 4" markerEnd="url(#wf-m-red)" />
          <path d={elbow([{ x: 100, y: 1000 }, { x: 52, y: 1000 }, { x: 52, y: 638 }, { x: 100, y: 638 }], 12)} fill="none" stroke={INK} strokeWidth="1.75" markerEnd="url(#wf-m-red)" />
          <line x1="210" y1="1020" x2="210" y2="1048" stroke={INK} strokeWidth="1.5" markerEnd="url(#wf-m-arrow)" />
          <Node active={cur === "email"} x={100} y={1048} w={220} h={58} title="Claude drafts the email" lines={[{ t: "Labelled v1, v2..." }]} butter={butter} />
          <line x1="210" y1="1106" x2="210" y2="1134" stroke={INK} strokeWidth="1.5" markerEnd="url(#wf-m-arrow)" />
          <Node active={cur === "send"} x={100} y={1134} w={220} h={58} title="Human sends" lines={[{ t: "To the client" }]} human butter={butter} />
          <line x1="210" y1="1192" x2="210" y2="1220" stroke={INK} strokeWidth="1.5" markerEnd="url(#wf-m-arrow)" />
          <Node active={cur === "closed"} x={100} y={1220} w={220} h={58} title="Closed" lines={[{ t: "Human says to end" }]} human butter={butter} />

          {/* Client changes after sending: back up the right lane into the proposal */}
          <path d={elbow([{ x: 320, y: 1163 }, { x: 358, y: 1163 }, { x: 358, y: 445 }, { x: 320, y: 445 }], 12)} fill="none" stroke={INK} strokeWidth="1.5" strokeDasharray="5 4" markerEnd="url(#wf-m-red)" />
          <text x="374" y="800" textAnchor="middle" fontFamily={FONT} fontSize="11" letterSpacing="1" fill={WARN} transform="rotate(-90 374 800)">CLIENT CHANGES</text>
        </svg>
      </div>

      <details className="mt-6">
        <summary className="cursor-pointer font-sans text-sm underline">Read the steps as a list</summary>
        <ol className="mt-4 grid gap-3">
          {STEP_LIST.map((s, i) => (
            <li key={s.t} className="rounded-md border px-4 py-3" style={{ borderColor: s.human ? butter : "rgba(251,246,234,0.35)", background: s.human ? "rgba(244,211,94,0.08)" : "transparent" }}>
              <p className="font-sans text-[11px] font-semibold uppercase tracking-[0.14em]" style={{ color: s.human ? butter : cream }}>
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
