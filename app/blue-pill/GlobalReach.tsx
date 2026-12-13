"use client";

import { useState } from "react";
import { AnimatePresence, motion } from "framer-motion";

const CREAM = "#F3EDE0";
const RULE = "rgba(243, 237, 224, 0.14)";
const ease = [0.22, 1, 0.36, 1] as const;

const MARKETS = ["Spain", "Portugal", "Latin America (Brazil, Chile, Venezuela, Peru)", "Mexico", "Middle East (Saudi Arabia)", "United States"];
const CLIENTS = ["BHP", "Samsung", "EY", "Siemens", "Amazon", "Thoughtworks", "Gartner", "Deloitte", "Shell"];

const TICKER_CSS = `
@keyframes gr-ticker { from { transform: translateX(0); } to { transform: translateX(-50%); } }
.gr-ticker-track { animation: gr-ticker 60s linear infinite; }
.gr-ticker:hover .gr-ticker-track { animation-play-state: paused; }
@media (prefers-reduced-motion: reduce) { .gr-ticker-track { animation: none; } }
`;

function Ticker({ names }: { names: string[] }) {
  const run = [...names, ...names];
  return (
    <div className="gr-ticker overflow-hidden border-y py-5" style={{ borderColor: RULE }} aria-label="Clients">
      <style dangerouslySetInnerHTML={{ __html: TICKER_CSS }} />
      <div className="gr-ticker-track flex w-max whitespace-nowrap">
        {run.map((n, i) => (
          <span key={`${n}-${i}`} className="flex items-center font-serif text-[clamp(18px,1.9vw,24px)] font-light">
            <span>{n}</span>
            <span aria-hidden className="mx-8 inline-block h-[6px] w-[6px] rounded-full" style={{ background: "#E0474C" }} />
          </span>
        ))}
      </div>
    </div>
  );
}

function Toggle({ label, items, id }: { label: string; items: string[]; id: string }) {
  const [open, setOpen] = useState(false);
  return (
    <div className="border-t pt-6" style={{ borderColor: RULE }}>
      <div className="flex items-center justify-between gap-6">
        <h3 className="font-serif text-[clamp(24px,2.6vw,34px)] font-light leading-[1.15]">{label}</h3>
        <button
          type="button"
          onClick={() => setOpen((o) => !o)}
          aria-expanded={open}
          aria-controls={id}
          className="flex shrink-0 items-center gap-3 font-mono text-[11px] uppercase tracking-[0.14em]"
        >
          {open ? "Close" : "Open"}
          <span aria-hidden className="relative h-5 w-5 transition-transform duration-500" style={{ transform: open ? "rotate(45deg)" : "rotate(0deg)" }}>
            <span className="absolute left-1/2 top-0 h-full w-px -translate-x-1/2 bg-current" />
            <span className="absolute left-0 top-1/2 h-px w-full -translate-y-1/2 bg-current" />
          </span>
        </button>
      </div>
      <AnimatePresence initial={false}>
        {open && (
          <motion.ul
            id={id}
            initial={{ height: 0, opacity: 0 }}
            animate={{ height: "auto", opacity: 1 }}
            exit={{ height: 0, opacity: 0 }}
            transition={{ duration: 0.7, ease }}
            className="mt-6 grid grid-cols-1 gap-x-10 overflow-hidden border-b sm:grid-cols-2"
            style={{ borderColor: RULE }}
          >
            {items.map((item) => (
              <li key={item} className="border-t py-4 font-serif text-[clamp(20px,2.2vw,28px)] font-light leading-[1.15]" style={{ borderColor: RULE }}>
                {item}
              </li>
            ))}
          </motion.ul>
        )}
      </AnimatePresence>
    </div>
  );
}

export default function GlobalReach() {
  return (
    <section className="mx-auto mb-20 max-w-5xl" style={{ color: CREAM }}>
      <div className="flex flex-col gap-5">
        <p className="font-sans text-[11px] font-semibold uppercase tracking-[0.2em] opacity-60">Global reach</p>
        <h2 className="max-w-3xl font-serif text-[clamp(24px,2.6vw,34px)] font-light leading-[1.15]" style={{ textWrap: "balance" }}>
          Business communication for the C-suite, across global markets
        </h2>
      </div>
      <div className="mt-12">
        <p className="mb-5 font-sans text-[11px] font-semibold uppercase tracking-[0.2em] opacity-60">Key clients</p>
        <Ticker names={CLIENTS} />
      </div>
      <div className="mt-12 flex flex-col gap-10">
        <Toggle label="Where I've advised" items={MARKETS} id="gr-regions" />
      </div>
    </section>
  );
}
