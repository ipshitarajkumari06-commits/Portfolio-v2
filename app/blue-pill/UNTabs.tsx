"use client";

import { useId, useState, type KeyboardEvent } from "react";

type Entry = { title: string; note: string; href?: string };

const RED = "#E8553D";
const INK = "#0F1B33";
const RULE = "rgba(15,27,51,0.18)";

// Papers, events and press as one tabbed panel: one list is visible at a time, so the section stays short.
export default function UNTabs({ papers, events, press }: { papers: Entry[]; events: Entry[]; press: Entry[] }) {
  const id = useId();
  const tabs = [
    { key: "papers", label: "Papers", items: papers },
    { key: "events", label: "Events", items: events },
    { key: "press", label: "Press", items: press },
  ] as const;
  const [active, setActive] = useState<(typeof tabs)[number]["key"]>("papers");
  const current = tabs.find((t) => t.key === active)!;

  // Arrow keys move between tabs, as the tab pattern expects.
  const onKey = (e: KeyboardEvent<HTMLButtonElement>, index: number) => {
    if (e.key !== "ArrowRight" && e.key !== "ArrowLeft") return;
    e.preventDefault();
    const next = (index + (e.key === "ArrowRight" ? 1 : tabs.length - 1)) % tabs.length;
    setActive(tabs[next].key);
    document.getElementById(`${id}-tab-${tabs[next].key}`)?.focus();
  };

  return (
    <div className="mt-12">
      <div role="tablist" aria-label="Papers, events and press" className="flex gap-7 border-b" style={{ borderColor: RULE }}>
        {tabs.map((t, i) => {
          const selected = t.key === active;
          return (
            <button
              key={t.key}
              id={`${id}-tab-${t.key}`}
              role="tab"
              type="button"
              aria-selected={selected}
              aria-controls={`${id}-panel`}
              tabIndex={selected ? 0 : -1}
              onClick={() => setActive(t.key)}
              onKeyDown={(e) => onKey(e, i)}
              className="relative -mb-px pb-3 font-sans text-[11px] font-semibold uppercase tracking-[0.22em] motion-safe:transition-opacity"
              style={{ color: INK, opacity: selected ? 1 : 0.5 }}
            >
              {t.label} <span className="opacity-60">{String(t.items.length).padStart(2, "0")}</span>
              <span
                aria-hidden
                className="absolute inset-x-0 bottom-0 h-[2px] origin-left motion-safe:transition-transform duration-300"
                style={{ background: RED, transform: selected ? "scaleX(1)" : "scaleX(0)" }}
              />
            </button>
          );
        })}
      </div>

      <div id={`${id}-panel`} role="tabpanel" aria-labelledby={`${id}-tab-${active}`} className="min-h-[18rem]">
        <ol>
          {current.items.map((a, i) => (
            <li key={a.title} className="grid grid-cols-[2.75rem_1fr] border-b py-6" style={{ borderColor: RULE }}>
              <span className="pt-1 font-serif text-xl italic" style={{ color: RED }}>
                {String(i + 1).padStart(2, "0")}
              </span>
              <div className="min-w-0">
                {a.href ? (
                  <a
                    href={a.href}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="group font-serif text-2xl font-normal leading-snug underline decoration-1 underline-offset-[6px]"
                    style={{ textDecorationColor: RED }}
                  >
                    {a.title}
                    <span aria-hidden className="ml-2 inline-block motion-safe:transition-transform group-hover:translate-x-1">→</span>
                  </a>
                ) : (
                  <span className="block font-serif text-2xl font-normal leading-snug">{a.title}</span>
                )}
                <span className="mt-3 block font-sans text-[10px] font-semibold uppercase tracking-[0.2em] opacity-60">{a.note}</span>
              </div>
            </li>
          ))}
        </ol>
      </div>
    </div>
  );
}
