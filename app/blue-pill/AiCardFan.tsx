"use client";

import { useEffect, useRef, useState, type ReactNode } from "react";
import { AnimatePresence, motion, useReducedMotion } from "framer-motion";

export type FanCard = { id: string; tag: string; title: string; content: ReactNode };

const CYAN = "#5CE1E6";

// A glass dashboard: a translucent frame with cyan-cornered panels. Selecting a panel opens its content
// in the frame below; selecting it again closes it.
export default function AiCardFan({ cards, heading, skills = [] }: { cards: FanCard[]; heading: string; skills?: string[] }) {
  const [open, setOpen] = useState<string | null>(null);
  const selected = cards.find((c) => c.id === open);
  const detailRef = useRef<HTMLDivElement>(null);
  const reduce = useReducedMotion();

  // Opening a case brings its panel to the top of the screen, so the reader sees where the case starts.
  useEffect(() => {
    if (!open) return;
    const t = window.setTimeout(() => detailRef.current?.scrollIntoView({ behavior: "smooth", block: "start" }), 60);
    return () => window.clearTimeout(t);
  }, [open]);

  // Closing a case returns the reader to the top of this dashboard, inside the AI section.
  function closeCase() {
    // Move to the dashboard top first, so the collapse happens out of view of the next section.
    const root = document.getElementById("ai-dashboard");
    if (root) root.scrollIntoView({ behavior: "auto", block: "start" });
    setOpen(null);
  }

  return (
    <div
      id="ai-dashboard"
      className="scroll-mt-40 relative overflow-hidden rounded-2xl p-5 sm:p-8"
      style={{
        background: "linear-gradient(180deg, rgba(14,38,56,0.42), rgba(8,20,32,0.55))",
        border: `1px solid rgba(92,225,230,0.45)`,
        boxShadow: "0 0 60px rgba(92,225,230,0.18), inset 0 0 40px rgba(92,225,230,0.06)",
        backdropFilter: "blur(10px)",
      }}
    >

      {/* HUD rings, slowly turning behind the panels */}
      <svg aria-hidden="true" className="pointer-events-none absolute -right-24 -top-24 h-72 w-72 opacity-30" viewBox="0 0 200 200">
        <circle cx="100" cy="100" r="96" fill="none" stroke={CYAN} strokeWidth="0.6" strokeDasharray="2 6" >
          {!reduce && <animateTransform attributeName="transform" type="rotate" from="0 100 100" to="360 100 100" dur="60s" repeatCount="indefinite" />}
        </circle>
        <circle cx="100" cy="100" r="70" fill="none" stroke={CYAN} strokeWidth="1" strokeDasharray="60 380" >
          {!reduce && <animateTransform attributeName="transform" type="rotate" from="360 100 100" to="0 100 100" dur="24s" repeatCount="indefinite" />}
        </circle>
      </svg>

      <div className="relative mb-6 flex items-center justify-between font-mono text-[11px] uppercase tracking-[0.25em]" style={{ color: CYAN }}>
        <span>{heading}</span>
        <span className="flex items-center gap-2">
          <span className="inline-block h-1.5 w-1.5 motion-safe:animate-pulse rounded-full" style={{ background: CYAN }} />
          Online
        </span>
      </div>

      <div className="relative -mx-5 flex snap-x snap-mandatory gap-4 overflow-x-auto px-5 pb-2 [scrollbar-width:none] sm:mx-0 sm:grid sm:grid-cols-6 sm:overflow-visible sm:p-0 [&::-webkit-scrollbar]:hidden">
        {cards.map((c, i) => {
          const active = open === c.id;
          return (
            <button
              key={c.id}
              type="button"
              aria-pressed={active}
              onClick={() => (active ? closeCase() : setOpen(c.id))}
              className={`group relative flex min-h-[150px] w-[72%] shrink-0 snap-start flex-col p-5 sm:w-auto sm:col-span-3 sm:min-h-[200px] text-left font-sans motion-safe:transition motion-safe:duration-300 motion-safe:hover:-translate-y-1 focus-visible:outline focus-visible:outline-2`}
              style={{
                background: active ? "rgba(92,225,230,0.16)" : "rgba(92,225,230,0.06)",
                border: `1px solid ${CYAN}${active ? "" : "55"}`,
                boxShadow: active ? "0 0 28px rgba(92,225,230,0.35)" : "0 0 14px rgba(92,225,230,0.12)",
                color: "#E6FBFC",
              }}
            >
              {/* scan line on hover */}
              <span aria-hidden="true" className="pointer-events-none absolute inset-x-0 top-0 h-px opacity-0 transition-all duration-700 motion-safe:group-hover:translate-y-[200px] group-hover:opacity-100" style={{ background: `linear-gradient(90deg, transparent, ${CYAN}, transparent)` }} />
              {/* corner brackets, as on the reference */}
              {["left-0 top-0 border-l border-t", "right-0 top-0 border-r border-t", "left-0 bottom-0 border-l border-b", "right-0 bottom-0 border-r border-b"].map((pos) => (
                <span key={pos} aria-hidden="true" className={`absolute h-3 w-3 ${pos}`} style={{ borderColor: CYAN }} />
              ))}
              <span className="flex flex-wrap justify-between gap-x-3 gap-y-1 font-mono text-[10px] uppercase tracking-[0.2em]" style={{ color: CYAN }}><span>{c.tag}</span><span className="whitespace-nowrap opacity-60">{String(i + 1).padStart(2, "0")} / {String(cards.length).padStart(2, "0")}</span></span>
              <span className={`mt-auto font-serif italic leading-snug text-2xl`}>{c.title}</span>
            </button>
          );
        })}
      </div>

      {skills.length > 0 && (
        <div className="relative mt-6 flex flex-wrap gap-2 border-t pt-5" style={{ borderColor: "rgba(92,225,230,0.25)" }}>
          {skills.map((k) => (
            <span key={k} className="rounded-full border px-3 py-1 font-mono text-[10px] uppercase tracking-[0.15em]" style={{ borderColor: "rgba(92,225,230,0.45)", color: CYAN }}>
              {k}
            </span>
          ))}
        </div>
      )}

      <AnimatePresence mode="wait">
        {selected && (
          <motion.div
            key={selected.id}
            ref={detailRef}
            style={{ scrollMarginTop: 96 }}
            initial={reduce ? false : { opacity: 0, y: 14 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0 }}
            transition={{ duration: reduce ? 0 : 0.3 }}
            className="relative mt-8 grid gap-6"
          >
            {selected.content}
            <button type="button" onClick={closeCase} className="justify-self-start font-sans text-sm underline underline-offset-4" style={{ color: CYAN }}>
              Close
            </button>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}
