"use client";

import { useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { brands, type Brand } from "@/lib/collections/brands";

const CREAM = "#F3EDE0";
const INK = "#141414";
const WINE = "#6B1E2E";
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
          <span key={`${n}-${i}`} className="flex items-center font-serif text-[clamp(18px,1.9vw,24px)] font-light">
            <span>{n}</span>
            <span aria-hidden className="mx-8 inline-block h-[6px] w-[6px] rounded-full" style={{ background: RED }} />
          </span>
        ))}
      </div>
    </div>
  );
}

// One line of the list: client, and the event beside it on wider screens.
function Row({ b }: { b: Brand }) {
  return (
    <li className="grid grid-cols-1 items-baseline gap-x-6 border-t py-4 sm:grid-cols-[1fr_minmax(0,40%)] sm:py-4" style={{ borderColor: RULE }}>
      <span className="font-serif text-[clamp(20px,2.2vw,28px)] font-light leading-[1.15]">{b.client}</span>
      <span className="mt-2 font-mono text-[11px] uppercase tracking-[0.14em] opacity-70 sm:mt-0 sm:text-right">{b.role}</span>
    </li>
  );
}

export default function Brands() {
  const [open, setOpen] = useState(false);
  // Phones start with the list showing; the + button closes and reopens it.
  const [phoneOpen, setPhoneOpen] = useState(true);
  // A fixed background, not a scroll-linked one: on phones the scroll-linked colour stayed wine and the heading
  // did not paint. The section starts in the wine of the band above it, then goes to ink lower down.
  return (
    <section id="brands" className="relative z-10 px-6 py-12 sm:px-10 sm:py-28" style={{ background: INK, color: CREAM }}>
      <div className="mx-auto max-w-[1200px]">
        <div>
          <Ticker />
        </div>

        <div className="mt-6 flex flex-col gap-5 border-t pt-6 sm:mt-12 sm:flex-row sm:items-end sm:justify-between" style={{ borderColor: RULE }}>
          <h2 className="block font-serif text-[clamp(24px,2.6vw,34px)] font-light leading-[1.15] sm:max-w-[24ch]" style={{ color: CREAM }}>
            <span className="sm:hidden">More brands, more work</span>
            <span className="hidden sm:inline">More of the work, and the brands behind it</span>
          </h2>
          <button
            type="button"
            onClick={() => setPhoneOpen((o) => !o)}
            aria-expanded={phoneOpen}
            aria-controls="brands-list-phone"
            className="flex shrink-0 items-center gap-3 font-mono text-[11px] uppercase tracking-[0.14em] sm:hidden" style={{ color: CREAM }}
          >
            {phoneOpen ? "Close" : "Open"}
            <span aria-hidden className="relative h-5 w-5 transition-transform duration-500" style={{ transform: phoneOpen ? "rotate(45deg)" : "rotate(0deg)" }}>
              <span className="absolute left-1/2 top-0 h-full w-px -translate-x-1/2 bg-current" />
              <span className="absolute left-0 top-1/2 h-px w-full -translate-y-1/2 bg-current" />
            </span>
          </button>
          <button
            type="button"
            onClick={() => setOpen((o) => !o)}
            aria-expanded={open}
            aria-controls="brands-list"
            className="hidden shrink-0 items-center gap-3 font-mono text-[11px] uppercase tracking-[0.14em] sm:flex" style={{ color: CREAM }}
          >
            {open ? "Close" : "Open"}
            <span aria-hidden className="relative h-5 w-5 transition-transform duration-500" style={{ transform: open ? "rotate(45deg)" : "rotate(0deg)" }}>
              <span className="absolute left-1/2 top-0 h-full w-px -translate-x-1/2 bg-current" />
              <span className="absolute left-0 top-1/2 h-px w-full -translate-y-1/2 bg-current" />
            </span>
          </button>
        </div>

        {/* Phones: the list is always shown, with no toggle. */}
        {phoneOpen && (
          <ul id="brands-list-phone" className="border-b sm:hidden" style={{ borderColor: RULE }}>
            {brands.map((b) => (
              <Row key={b.client} b={b} />
            ))}
          </ul>
        )}

        {/* Wider screens: the list opens and closes with the button. */}
        <AnimatePresence initial={false}>
          {open && (
            <motion.div
              id="brands-list"
              initial={{ height: 0, opacity: 0 }}
              animate={{ height: "auto", opacity: 1 }}
              exit={{ height: 0, opacity: 0 }}
              transition={{ duration: 0.7, ease }}
              className="hidden overflow-hidden sm:block"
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
