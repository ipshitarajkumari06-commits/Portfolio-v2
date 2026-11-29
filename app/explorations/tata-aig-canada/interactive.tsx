"use client";

import { useEffect, useRef, useState, type KeyboardEvent as RKeyboardEvent, type PointerEvent as RPointerEvent, type ReactNode } from "react";
import { createPortal } from "react-dom";
import Image from "next/image";

// Brass line across the top that fills as the reader scrolls.
export function ReadingProgress() {
  const [progress, setProgress] = useState(0);

  useEffect(() => {
    const onScroll = () => {
      const el = document.documentElement;
      const max = el.scrollHeight - el.clientHeight;
      setProgress(max > 0 ? el.scrollTop / max : 0);
    };
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  return (
    <div
      aria-hidden="true"
      className="fixed inset-x-0 top-0 z-50 h-[2px] origin-left bg-[#C9A46A]"
      style={{ transform: `scaleX(${progress})` }}
    />
  );
}

// Sticky route chips. The chip for the stop in view is highlighted, and each chip jumps to its stop.
export function RouteNav({ stops }: { stops: { days: string; place: string }[] }) {
  const [active, setActive] = useState(0);

  useEffect(() => {
    const els = stops
      .map((_, i) => document.getElementById(`stop-${i}`))
      .filter((el): el is HTMLElement => el !== null);
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) setActive(Number(entry.target.id.split("-")[1]));
        });
      },
      { rootMargin: "-40% 0px -50% 0px" },
    );
    els.forEach((el) => observer.observe(el));
    return () => observer.disconnect();
  }, [stops]);

  return (
    <nav
      aria-label="Route"
      className="ocean-tile sticky top-16 z-40 -mx-[16px] overflow-x-auto px-[16px] py-3 backdrop-blur md:-mx-0 md:px-0"
    >
      <ol className="flex flex-wrap gap-2">
        {stops.map((stop, i) => (
          <li key={stop.place}>
            <a
              href={`#stop-${i}`}
              aria-current={active === i ? "true" : undefined}
              className={`inline-block rounded-full border px-4 py-1.5 font-mono text-[12px] uppercase tracking-[0.12em] transition-colors duration-300 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#C9A46A] ${
                active === i
                  ? "border-[#C9A46A] bg-[#C9A46A]/15 text-[#C9A46A]"
                  : "border-[#A8DCE0]/25 text-fg/70 hover:border-[#A8DCE0]/60 hover:text-fg"
              }`}
            >
              {stop.place}
            </a>
          </li>
        ))}
      </ol>
    </nav>
  );
}

// Counts a figure up from zero once it scrolls into view. Non-numeric values are shown as they are.
export function CountUp({ value }: { value: string }) {
  const ref = useRef<HTMLSpanElement>(null);
  const [text, setText] = useState(value);

  useEffect(() => {
    const target = Number(value);
    const el = ref.current;
    if (Number.isNaN(target) || !el) return;
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;

    let started = false;
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (!entry.isIntersecting || started) return;
        started = true;
        setText("0");
        const start = performance.now();
        const duration = 1200;
        const tick = (now: number) => {
          const k = Math.min((now - start) / duration, 1);
          setText(String(Math.round(target * (1 - Math.pow(1 - k, 3)))));
          if (k < 1) requestAnimationFrame(tick);
        };
        requestAnimationFrame(tick);
      },
      { threshold: 0.6 },
    );
    observer.observe(el);
    return () => observer.disconnect();
  }, [value]);

  return <span ref={ref}>{text}</span>;
}

// A card with a soft light that follows the cursor across its surface.
export function SpotCard({ children, className = "" }: { children: ReactNode; className?: string }) {
  const onMove = (e: RPointerEvent<HTMLDivElement>) => {
    const r = e.currentTarget.getBoundingClientRect();
    e.currentTarget.style.setProperty("--mx", `${e.clientX - r.left}px`);
    e.currentTarget.style.setProperty("--my", `${e.clientY - r.top}px`);
    // Tilt toward the cursor: the card leans into the pointer like a physical tile.
    const px = (e.clientX - r.left) / r.width - 0.5;
    const py = (e.clientY - r.top) / r.height - 0.5;
    e.currentTarget.style.setProperty("--ry", `${px * 8}deg`);
    e.currentTarget.style.setProperty("--rx", `${-py * 8}deg`);
  };
  const onLeave = (e: RPointerEvent<HTMLDivElement>) => {
    e.currentTarget.style.setProperty("--rx", "0deg");
    e.currentTarget.style.setProperty("--ry", "0deg");
  };
  return (
    <div
      onPointerMove={onMove}
      onPointerLeave={onLeave}
      className={`group relative overflow-hidden transition-transform duration-300 ease-out ${className}`}
      style={{ transform: "perspective(900px) rotateX(var(--rx, 0deg)) rotateY(var(--ry, 0deg))" }}
    >
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 opacity-0 transition-opacity duration-500 group-hover:opacity-100"
        style={{ background: "radial-gradient(360px circle at var(--mx, 50%) var(--my, 50%), rgba(168,220,224,0.16), transparent 70%)" }}
      />
      <div className="relative">{children}</div>
    </div>
  );
}

// Headline words rise in one after another on load. Reduced motion shows the words at once.
export function RevealWords({ text }: { text: string }) {
  const words = text.split(" ");
  return (
    <>
      <style>{`
        @keyframes word-in { from { opacity: 0; transform: translateY(40%) } to { opacity: 1; transform: none } }
        @media (prefers-reduced-motion: reduce) { .word-in { animation: none !important; opacity: 1 !important; transform: none !important } }
      `}</style>
      {words.map((w, i) => (
        <span key={i}>
          <span
            className="word-in inline-block"
            style={{ animation: `word-in 0.9s cubic-bezier(0.22,1,0.36,1) ${i * 0.07}s both` }}
          >
            {w}
          </span>
          {i < words.length - 1 ? " " : ""}
        </span>
      ))}
    </>
  );
}

// A ring that follows the cursor on desktop and swells over links and stop titles.
export function CursorDot() {
  const ref = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const dot = ref.current;
    if (!dot || window.matchMedia("(hover: none)").matches) return;
    let x = 0;
    let y = 0;
    let tx = 0;
    let ty = 0;
    let big = false;
    let raf = 0;
    const move = (e: PointerEvent) => {
      tx = e.clientX;
      ty = e.clientY;
    };
    const over = (e: PointerEvent) => {
      const t = e.target as HTMLElement | null;
      big = !!t?.closest("a, button, [data-swell]");
    };
    const loop = () => {
      x += (tx - x) * 0.22;
      y += (ty - y) * 0.22;
      dot.style.transform = `translate3d(${x}px, ${y}px, 0) translate(-50%, -50%) scale(${big ? 3 : 1})`;
      raf = requestAnimationFrame(loop);
    };
    window.addEventListener("pointermove", move, { passive: true });
    window.addEventListener("pointerover", over, { passive: true });
    raf = requestAnimationFrame(loop);
    return () => {
      window.removeEventListener("pointermove", move);
      window.removeEventListener("pointerover", over);
      cancelAnimationFrame(raf);
    };
  }, []);

  return (
    <div
      ref={ref}
      aria-hidden="true"
      className="pointer-events-none fixed left-0 top-0 z-[60] hidden h-4 w-4 rounded-full border border-[#A8DCE0] bg-[#A8DCE0]/15 mix-blend-screen md:block"
    />
  );
}

// The aerial photo fills the page behind the text. As the reader scrolls, the photo drifts so the
// yacht appears to sail down through the page. On a pointer device the photo also leans a few
// pixels toward the cursor, which gives the sea depth. A navy wash keeps the text readable.
export function SeaBackdrop({ src, children }: { src: string; children: ReactNode }) {
  const photo = useRef<HTMLDivElement>(null);
  const lean = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const el = photo.current;
    const inner = lean.current;
    if (!el || !inner || window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;

    let frame = 0;
    const update = () => {
      frame = 0;
      const max = document.documentElement.scrollHeight - window.innerHeight;
      const progress = max > 0 ? Math.min(Math.max(window.scrollY / max, 0), 1) : 0;
      el.style.transform = `translate3d(0, ${progress * 14 - 7}%, 0)`;
    };
    const onScroll = () => {
      if (!frame) frame = requestAnimationFrame(update);
    };
    const onPointer = (e: PointerEvent) => {
      const x = e.clientX / window.innerWidth - 0.5;
      const y = e.clientY / window.innerHeight - 0.5;
      inner.style.transform = `translate3d(${x * -18}px, ${y * -18}px, 0)`;
    };

    update();
    window.addEventListener("scroll", onScroll, { passive: true });
    window.addEventListener("resize", onScroll);
    if (window.matchMedia("(hover: hover)").matches) {
      window.addEventListener("pointermove", onPointer, { passive: true });
    }
    return () => {
      window.removeEventListener("scroll", onScroll);
      window.removeEventListener("resize", onScroll);
      window.removeEventListener("pointermove", onPointer);
      if (frame) cancelAnimationFrame(frame);
    };
  }, []);

  return (
    <>
      <div aria-hidden="true" className="pointer-events-none fixed inset-0 z-0 overflow-hidden">
        <div ref={photo} className="absolute -inset-y-[8%] -inset-x-[4%] will-change-transform">
          <div ref={lean} className="absolute inset-0 will-change-transform">
            <Image src={src} alt="" fill priority unoptimized sizes="100vw" className="object-cover" />
          </div>
        </div>
        <div className="absolute inset-0 bg-gradient-to-b from-[#03263D]/80 via-[#03263D]/65 to-[#03263D]/88" />
      </div>
      <div className="relative">{children}</div>
    </>
  );
}

// Text that lights up word by word as the reader scrolls past it.
export function ScrollWords({ text, className = "" }: { text: string; className?: string }) {
  const ref = useRef<HTMLParagraphElement>(null);
  const [progress, setProgress] = useState(0);
  const words = text.split(" ");

  useEffect(() => {
    const onScroll = () => {
      const el = ref.current;
      if (!el) return;
      const r = el.getBoundingClientRect();
      const v = (window.innerHeight * 0.85 - r.top) / (r.height + window.innerHeight * 0.3);
      setProgress(Math.min(Math.max(v, 0), 1));
    };
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    window.addEventListener("resize", onScroll);
    return () => {
      window.removeEventListener("scroll", onScroll);
      window.removeEventListener("resize", onScroll);
    };
  }, []);

  const lit = Math.round(progress * words.length);
  return (
    <p ref={ref} className={className}>
      {words.map((w, i) => (
        <span key={i} className={`transition-colors duration-300 ${i < lit ? "text-[#F3FBFC]" : "text-[#F3FBFC]/30"}`}>
          {w}
          {i < words.length - 1 ? " " : ""}
        </span>
      ))}
    </p>
  );
}

// Wraps a figure so a click (or tap) opens the full photo in a dialog. Escape or a click outside closes it.
export function ZoomImage({ src, alt, children }: { src: string; alt: string; children: ReactNode }) {
  const dialog = useRef<HTMLDialogElement>(null);

  return (
    <>
      <button
        type="button"
        onClick={() => dialog.current?.showModal()}
        aria-label={`Enlarge: ${alt}`}
        className="block w-full cursor-zoom-in rounded-2xl text-left focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#C9A46A]"
      >
        {children}
      </button>
      <dialog
        ref={dialog}
        onClick={(e) => {
          if (e.target === e.currentTarget) e.currentTarget.close();
        }}
        className="m-auto h-[88vh] w-[94vw] max-h-none max-w-none bg-transparent p-0 backdrop:bg-[#03263D]/90 backdrop:backdrop-blur-sm"
      >
        <div className="relative h-full w-full">
          <Image src={src} alt={alt} fill sizes="94vw" className="object-contain" />
        </div>
        <button
          type="button"
          onClick={() => dialog.current?.close()}
          className="absolute right-2 top-2 rounded-full border border-[#A8DCE0]/40 bg-[#03263D]/80 px-4 py-1.5 font-mono text-[12px] uppercase tracking-[0.12em] text-[#A8DCE0] hover:text-fg focus-visible:outline focus-visible:outline-2 focus-visible:outline-[#C9A46A]"
        >
          Close
        </button>
      </dialog>
    </>
  );
}

// The page sits under water: slow, moving caustic light across the whole page, plus a ripple on
// each click. Stays behind the content and is off for reduced motion.
export function Underwater() {
  const ref = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const layer = ref.current;
    const parent = layer?.parentElement;
    if (!layer || !parent) return;
    // A click sends a ring across the water from the point of contact.
    const down = (e: PointerEvent) => {
      if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
      const r = parent.getBoundingClientRect();
      const ring = document.createElement("span");
      ring.style.cssText = `position:absolute;left:${e.clientX - r.left}px;top:${e.clientY - r.top}px;width:0;height:0;border:1px solid rgba(168,220,224,0.7);border-radius:50%;transform:translate(-50%,-50%);animation:ripple-out 1.4s ease-out forwards;pointer-events:none;`;
      layer.appendChild(ring);
      window.setTimeout(() => ring.remove(), 1500);
    };
    window.addEventListener("pointerdown", down, { passive: true });
    return () => {
      window.removeEventListener("pointerdown", down);
    };
  }, []);

  return (
    <div ref={ref} aria-hidden="true" className="pointer-events-none absolute inset-0 z-[-1] overflow-hidden">
      <style>{`
        @keyframes caustic-a { 0%,100% { transform: translate3d(-4%,-3%,0) rotate(0deg) } 50% { transform: translate3d(3%,4%,0) rotate(6deg) } }
        @keyframes ripple-out { to { width: 320px; height: 320px; opacity: 0 } }
        @keyframes caustic-b { 0%,100% { transform: translate3d(3%,2%,0) rotate(0deg) } 50% { transform: translate3d(-3%,-4%,0) rotate(-5deg) } }
        @media (prefers-reduced-motion: reduce) { .caustic { animation: none !important } }
      `}</style>
      <div
        className="caustic absolute -inset-[10%] opacity-[0.14] mix-blend-screen"
        style={{
          animation: "caustic-a 22s ease-in-out infinite",
          backgroundImage:
            "radial-gradient(ellipse 140px 70px at 20% 30%, rgba(168,220,224,0.9), transparent 70%), radial-gradient(ellipse 200px 90px at 70% 60%, rgba(255,255,255,0.7), transparent 70%), radial-gradient(ellipse 160px 80px at 45% 85%, rgba(168,220,224,0.8), transparent 70%), radial-gradient(ellipse 120px 60px at 85% 15%, rgba(255,255,255,0.6), transparent 70%)",
          filter: "blur(14px)",
        }}
      />
      <div
        className="caustic absolute -inset-[10%] opacity-[0.1] mix-blend-screen"
        style={{
          animation: "caustic-b 30s ease-in-out infinite",
          backgroundImage:
            "radial-gradient(ellipse 260px 110px at 30% 20%, rgba(168,220,224,0.8), transparent 70%), radial-gradient(ellipse 220px 100px at 75% 75%, rgba(255,255,255,0.5), transparent 70%)",
          filter: "blur(18px)",
        }}
      />
    </div>
  );
}

export type TimelineTag = { label: string; href: string };
export type TimelineDay = { day: string; added: string; note: string; tags?: TimelineTag[] };
export type TimelineThread = { label: string; from: number; to: number; color: string; href: string };

// Eight day nodes. Hover, tap or use the arrow keys to move between days, or press Play to tour them.
// A marker slides to the selected day, the threads running through it grow to full, and the panel
// below animates in with the day's detail.
const pad = (n: number | string) => String(n).padStart(2, "0");

export function DayTimeline({ days, threads }: { days: TimelineDay[]; threads: TimelineThread[] }) {
  const [selected, setSelected] = useState(0);
  const [playing, setPlaying] = useState(false);
  const [returnY, setReturnY] = useState<number | null>(null);

  // Jump to the section that explains a tag, and remember where the reader was.
  const jump = (href: string) => {
    const target = document.querySelector(href);
    if (!target) return;
    setReturnY(window.scrollY);
    target.scrollIntoView({ behavior: "smooth", block: "start" });
    // Show-and-tell cue: a faint gold glow around the section that explains the tag.
    target.classList.add("section-cue");
    window.setTimeout(() => target.classList.remove("section-cue"), 2800);
  };

  const back = () => {
    if (returnY === null) return;
    window.scrollTo({ top: returnY, behavior: "smooth" });
    setReturnY(null);
  };
  const dayRefs = useRef<(HTMLButtonElement | null)[]>([]);
  const cols = days.length;
  const current = days[selected];
  const gridStyle = { gridTemplateColumns: `repeat(${cols}, minmax(0, 1fr))` };
  const activeThreads = threads.filter((t) => selected >= t.from && selected <= t.to);
  const markerLeft = `${(100 / cols) * selected}%`;

  // Tour: step forward one day every few seconds, and stop on the last day.
  useEffect(() => {
    if (!playing) return;
    const id = window.setInterval(() => {
      setSelected((s) => Math.min(s + 1, cols - 1));
    }, 2600);
    return () => window.clearInterval(id);
  }, [playing, cols]);

  useEffect(() => {
    if (playing && selected >= cols - 1) setPlaying(false);
  }, [playing, selected, cols]);

  const togglePlay = () => {
    if (!playing && selected >= cols - 1) setSelected(0);
    setPlaying((p) => !p);
  };

  const go = (next: number) => {
    setPlaying(false);
    setSelected(next);
    dayRefs.current[next]?.focus();
  };

  const onKeyDown = (e: RKeyboardEvent<HTMLDivElement>) => {
    if (e.key === "ArrowRight") {
      e.preventDefault();
      go(Math.min(selected + 1, cols - 1));
    } else if (e.key === "ArrowLeft") {
      e.preventDefault();
      go(Math.max(selected - 1, 0));
    }
  };

  return (
    <div onKeyDown={onKeyDown}>
      <div className="flex flex-wrap items-center justify-between gap-4">
        <p className="font-mono text-xs uppercase tracking-[0.14em] text-fg/60">
          Day {selected + 1} of {cols}
        </p>
        <button
          type="button"
          onClick={togglePlay}
          aria-label={playing ? "Pause the tour of the days" : "Play the tour of the days"}
          className="rounded-full border border-[#C9A46A]/50 px-4 py-1.5 font-mono text-xs uppercase tracking-[0.14em] text-[#C9A46A] transition-colors hover:bg-[#C9A46A]/10 focus-visible:outline focus-visible:outline-2 focus-visible:outline-[#C9A46A]"
        >
          {playing ? "Pause" : "Play the days"}
        </button>
      </div>

      <div className="mt-4 overflow-x-auto pb-4 pt-4">
        <div className="relative min-[600px]:min-w-[560px]">
          <span
            aria-hidden="true"
            className="pointer-events-none absolute top-[-14px] h-1.5 w-1.5 rounded-full bg-[#C9A46A] transition-[left] duration-500 ease-out"
            style={{ left: markerLeft }}
          />

          <div className="grid" style={gridStyle}>
            {days.map((d, i) => {
              const on = i === selected;
              return (
                <button
                  key={d.day}
                  ref={(el) => {
                    dayRefs.current[i] = el;
                  }}
                  type="button"
                  aria-pressed={on}
                  onClick={() => go(i)}
                  onPointerEnter={(e) => {
                    if (e.pointerType === "mouse" && !playing) {
                      setSelected(i);
                    }
                  }}
                  className="group flex flex-col items-start pr-4 text-left focus-visible:outline focus-visible:outline-2 focus-visible:outline-[#C9A46A]"
                >
                  <span
                    className={`font-mono text-2xl font-light leading-none tabular-nums transition-all duration-500 sm:text-4xl md:text-5xl ${
                      on ? "text-fg" : "text-fg/35 group-hover:text-fg/55"
                    }`}
                  >
                    {pad(d.day)}
                  </span>
                  <span
                    className={`mt-3 hidden font-sans text-xs font-semibold leading-snug transition-colors duration-300 min-[600px]:block ${
                      on ? "text-[#C9A46A]" : "text-fg/40"
                    }`}
                  >
                    {d.added}
                  </span>
                </button>
              );
            })}
          </div>

          <div className="mt-10 space-y-5">
            {threads.map((t) => {
              const active = selected >= t.from && selected <= t.to;
              return (
                <button
                  key={t.label}
                  type="button"
                  aria-pressed={active}
                  onClick={() => go(t.from)}
                  className="grid w-full text-left focus-visible:outline focus-visible:outline-2 focus-visible:outline-[#C9A46A]"
                  style={gridStyle}
                >
                  <span className="pr-4" style={{ gridColumn: `${t.from + 1} / ${t.to + 2}` }}>
                    <span
                      className="thread-bar relative block h-1 origin-left overflow-hidden rounded-full"
                      style={{ backgroundColor: t.color, animationDelay: `${t.from * 0.12}s` }}
                    >
                      {active && (
                        <span aria-hidden="true" className="thread-sheen absolute inset-y-0 w-1/3 bg-gradient-to-r from-transparent via-white/70 to-transparent" />
                      )}
                    </span>
                    <span className="mt-2 block whitespace-nowrap font-mono text-xs uppercase tracking-[0.14em]" style={{ color: t.color }}>
                      {t.label}
                    </span>
                  </span>
                </button>
              );
            })}
          </div>
        </div>
      </div>

      <div
        key={selected}
        aria-live="polite"
        className="timeline-panel mt-8 min-h-[7.5rem] rounded-2xl border border-[#C9A46A]/30 bg-[#03263D]/50 p-6 md:p-8"
      >
        <div className="flex flex-col gap-6 md:flex-row md:items-end md:gap-10">
          <p className="font-mono text-6xl font-light leading-none tabular-nums text-[#C9A46A] md:text-7xl">{pad(current.day)}</p>
          <div>
            <p className="font-sans text-base font-semibold text-fg md:text-lg">{current.added}</p>
            <p className="mt-2 font-sans text-base font-light leading-relaxed text-left md:text-justify text-fg/80">{current.note}</p>
          </div>
        </div>
        {(activeThreads.length > 0 || (current.tags?.length ?? 0) > 0) && (
          <div className="mt-5 flex flex-wrap gap-2">
            {(current.tags ?? []).map((tag) => (
              <button
                key={tag.label}
                type="button"
                onClick={() => jump(tag.href)}
                className="rounded-full border border-fg/40 px-3 py-1 font-mono text-xs uppercase tracking-[0.12em] text-fg/80 transition-colors hover:border-[#C9A46A] hover:text-[#C9A46A] focus-visible:outline focus-visible:outline-2 focus-visible:outline-[#C9A46A]"
              >
                {tag.label} ↗
              </button>
            ))}
            {activeThreads.map((t) => (
              <button
                key={t.label}
                type="button"
                onClick={() => jump(t.href)}
                className="rounded-full border px-3 py-1 font-mono text-xs uppercase tracking-[0.12em] transition-opacity hover:opacity-70 focus-visible:outline focus-visible:outline-2 focus-visible:outline-[#C9A46A]"
                style={{ borderColor: t.color, color: t.color }}
              >
                {t.label} ↗
              </button>
            ))}
          </div>
        )}
      </div>

      {returnY !== null &&
        createPortal(
          <button
            type="button"
            onClick={back}
            className="fixed bottom-6 right-6 z-50 rounded-full border border-[#C9A46A] bg-[#03263D]/95 px-5 py-2 font-mono text-xs uppercase tracking-[0.14em] text-[#C9A46A] shadow-lg backdrop-blur focus-visible:outline focus-visible:outline-2 focus-visible:outline-[#C9A46A]"
          >
            ↩ Back to the timeline
          </button>,
          document.body
        )}

      <style>{`
        @keyframes timeline-in { from { opacity: 0; transform: translateY(12px) } to { opacity: 1; transform: none } }
        @keyframes thread-grow { from { transform: scaleX(0) } to { transform: scaleX(1) } }
        @keyframes thread-sheen { from { left: -40% } to { left: 110% } }
        .thread-bar { animation: thread-grow 0.9s ease-out both }
        .thread-sheen { animation: thread-sheen 2.4s linear infinite }
        @keyframes section-cue-glow { 0%, 100% { background-color: rgba(201,164,106,0) } 25%, 70% { background-color: rgba(201,164,106,0.22) } }
        .section-cue { animation: section-cue-glow 2.8s ease-in-out both; border-radius: 0.25rem; box-decoration-break: clone; -webkit-box-decoration-break: clone }
        .timeline-panel { animation: timeline-in 0.5s ease-out }
        @media (prefers-reduced-motion: reduce) {
          .timeline-panel, .thread-bar, .thread-sheen, .section-cue { animation: none }
        }
      `}</style>
    </div>
  );
}
