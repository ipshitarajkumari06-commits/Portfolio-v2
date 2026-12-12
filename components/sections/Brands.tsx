"use client";

import { useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { brands, type Brand } from "@/lib/collections/brands";

const CREAM = "#F3EDE0";
const INK = "#141414";
const RED = "#E0474C";
const RULE = "rgba(243, 237, 224, 0.14)";
const ease = [0.22, 1, 0.36, 1] as const;

const TICKER_CSS = `
@keyframes brands-ticker { from { transform: translateX(0); } to { transform: translateX(-50%); } }
.brands-ticker-track { animation: brands-ticker 60s linear infinite; }
.brands-ticker:hover .brands-ticker-track { animation-play-state: paused; }
@media (prefers-reduced-motion: reduce) { .brands-ticker-track { animation: none; } }
`;

function Ticker() {
  const names = brands.map((b) => b.client);
  const run = [...names, ...names];
  return (
    <div className="brands-ticker overflow-hidden border-y py-5" style={{ borderColor: RULE }} aria-label="Clients">
      <style dangerouslySetInnerHTML={{ __html: TICKER_CSS }} />
      <div className="brands-ticker-track flex w-max whitespace-nowrap">
        {run.map((n, i) => (
          <span key={`${n}-${i}`} className="flex items-center font-serif text-[clamp(22px,2.4vw,32px)] font-light">
            <span>{n}</span>
            <span aria-hidden className="mx-8 inline-block h-[6px] w-[6px] rounded-full" style={{ background: RED }} />
          </span>
        ))}
      </div>
    </div>
  );
}

// One line of the list: number, client, and the event beside it on wider screens.
function Row({ b }: { b: Brand }) {
  return (
    <li className="grid grid-cols-1 items-baseline gap-x-6 border-t py-6 sm:grid-cols-[1fr_minmax(0,40%)] sm:py-7" style={{ borderColor: RULE }}>
      <span className="font-serif text-[clamp(26px,3.2vw,44px)] font-light leading-[1.05]">{b.client}</span>
      <span className="mt-2 font-mono text-[11px] uppercase tracking-[0.14em] opacity-70 sm:mt-0 sm:text-right">
        {b.role}
      </span>
    </li>
  );
}

export default function Brands() {
  const [open, setOpen] = useState(false);
  return (
    <section id="brands" className="px-6 py-28 sm:px-10" style={{ background: INK, color: CREAM }}>
      <div className="mx-auto max-w-[1200px]">
        <motion.div
          className="flex flex-col gap-6 sm:flex-row sm:items-end sm:justify-between"
          initial={{ opacity: 0, y: 32 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.5 }}
          transition={{ duration: 0.9, ease }}
        >
          <h2 className="max-w-[18ch] font-serif text-[clamp(34px,4.8vw,60px)] font-light leading-[1.02]" style={{ color: CREAM, textWrap: "balance" }}>
            More of the work, and the brands behind it
          </h2>
          <span className="h-px w-24 sm:mb-4" style={{ background: RED }} aria-hidden />
        </motion.div>

        <div className="mt-14">
          <Ticker />
        </div>

        <div className="mt-14 flex items-center justify-between border-t pt-6" style={{ borderColor: RULE }}>
          <span className="font-mono text-[11px] uppercase tracking-[0.14em] opacity-70">All brands and events</span>
          <button
            type="button"
            onClick={() => setOpen((o) => !o)}
            aria-expanded={open}
            aria-controls="brands-list"
            className="flex items-center gap-3 font-mono text-[11px] uppercase tracking-[0.14em]"
          >
            {open ? "Close" : "Open"}
            <span aria-hidden className="relative h-5 w-5 transition-transform duration-500" style={{ transform: open ? "rotate(45deg)" : "rotate(0deg)" }}>
              <span className="absolute left-1/2 top-0 h-full w-px -translate-x-1/2" style={{ background: CREAM }} />
              <span className="absolute left-0 top-1/2 h-px w-full -translate-y-1/2" style={{ background: CREAM }} />
            </span>
          </button>
        </div>

        <AnimatePresence initial={false}>
          {open && (
            <motion.div
              id="brands-list"
              initial={{ height: 0, opacity: 0 }}
              animate={{ height: "auto", opacity: 1 }}
              exit={{ height: 0, opacity: 0 }}
              transition={{ duration: 0.7, ease }}
              className="overflow-hidden"
            >
              <ul className="border-b" style={{ borderColor: RULE }}>
                {brands.map((b) => (
                  <Row key={b.client} b={b} />
                ))}
              </ul>
            </motion.div>
          )}
        </AnimatePresence>
      </div>
    </section>
  );
}
