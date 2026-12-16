"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { useEffect, useState } from "react";
import { concepts } from "@/lib/collections/concepts";

type Child = { label: string; href: string };

// Experiential and Beyond open a short list on hover (desktop) or tap (phones).
const MENU: { label: string; href: string; children: Child[] }[] = [
  {
    label: "Experiential",
    href: "/#selected-work",
    children: [
      { label: "Selected Work", href: "/#selected-work" },
      { label: "Concepts", href: "/#concepts" },
    ],
  },
  {
    label: "Beyond",
    href: "/blue-pill",
    children: [
      { label: "United Nations", href: "/blue-pill#un-work" },
      { label: "AI", href: "/blue-pill#ai-work" },
    ],
  },
];

export default function Nav() {
  const [scrolled, setScrolled] = useState(false);
  const [openMenu, setOpenMenu] = useState<string | null>(null);
  const pathname = usePathname();
  // Concept notes have their own background, so the header takes that page's text colour.
  const slug = pathname.match(/^\/concepts\/([^/]+)/)?.[1];
  const tone = concepts.find((c) => c.slug === slug)?.tone;

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 24);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  // Close any open list when the page changes.
  useEffect(() => setOpenMenu(null), [pathname]);

  const linkStyle = tone ? { color: tone.fg, opacity: 0.85 } : undefined;
  const linkClass =
    "-my-3 py-3 font-sans text-[12px] uppercase tracking-[0.1em] text-fg/70 transition-colors hover:text-fg sm:text-[13px] sm:tracking-[0.14em]";

  return (
    <header
      className={`fixed inset-x-0 top-0 z-50 transition-colors duration-500 ease-cinematic ${
        scrolled ? "border-b border-line bg-bg/80 backdrop-blur-md" : "border-b border-transparent bg-transparent"
      }`}
    >
      <div className="mx-auto flex w-full max-w-container items-center justify-between px-gutter py-4 sm:py-5">
        <Link
          href="/"
          className="-my-3 py-3 font-serif text-lg tracking-tight text-fg transition-opacity hover:opacity-70"
          style={tone ? { color: tone.fg } : undefined}
          aria-label="Ipshita Rajkumari — home"
        >
          IR
        </Link>

        <nav className="flex items-center gap-4 sm:gap-10">
          {MENU.map((item) => {
            const open = openMenu === item.label;
            return (
              <div key={item.label} className="group relative">
                <button
                  type="button"
                  style={linkStyle}
                  aria-expanded={open}
                  aria-haspopup="true"
                  onClick={() => setOpenMenu(open ? null : item.label)}
                  className={`${linkClass} flex items-center gap-2`}
                >
                  {item.label}
                  <span
                    aria-hidden
                    className={`inline-block text-[10px] transition-transform duration-300 ${open ? "rotate-180" : ""} group-hover:rotate-180`}
                  >
                    ↓
                  </span>
                </button>

                {/* Panel: hidden until hover or tap, and out of the tab order while hidden. */}
                <div
                  className={`fixed inset-x-4 top-[68px] border border-line bg-bg/95 shadow-[0_24px_60px_-20px_rgba(0,0,0,0.5)] backdrop-blur-md transition-all duration-300 ease-out sm:absolute sm:inset-x-auto sm:top-full sm:mt-5 sm:w-[290px] ${
                    item.label === "Experiential" ? "sm:left-0" : "sm:right-0"
                  } ${
                    open ? "visible translate-y-0 opacity-100" : "invisible -translate-y-1 opacity-0"
                  } group-hover:visible group-hover:translate-y-0 group-hover:opacity-100`}
                >
                  <p className="border-b border-line px-5 py-3 font-mono text-[10px] uppercase tracking-[0.16em] text-fg/50">
                    {item.label}
                  </p>
                  <ul>
                    {item.children.map((child, i) => (
                      <li key={child.href} className="border-b border-line last:border-b-0">
                        <Link
                          href={child.href}
                          onClick={(e) => {
                            setOpenMenu(null);
                            // On the home page, set the hash so the Selected Work and Concepts landing runs.
                            if (pathname === "/" && child.href.startsWith("/#")) {
                              e.preventDefault();
                              window.location.hash = child.href.slice(2);
                            }
                          }}
                          className="group/item flex items-baseline gap-4 px-5 py-4 transition-colors hover:bg-fg/[0.04]"
                        >
                          <span className="font-mono text-[10px] tracking-[0.14em] text-fg/40">0{i + 1}</span>
                          <span className="flex-1 font-serif text-[20px] font-light leading-tight text-fg">{child.label}</span>
                          <span
                            aria-hidden
                            className="translate-x-[-4px] text-fg/40 opacity-0 transition-all duration-300 group-hover/item:translate-x-0 group-hover/item:opacity-100"
                          >
                            →
                          </span>
                        </Link>
                      </li>
                    ))}
                  </ul>
                </div>
              </div>
            );
          })}
          <Link href="/contact" style={linkStyle} className={linkClass}>
            Contact
          </Link>
        </nav>
      </div>
    </header>
  );
}
