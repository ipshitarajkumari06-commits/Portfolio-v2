"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { useEffect, useState } from "react";
import { concepts } from "@/lib/collections/concepts";

// Each item opens a short list on hover (desktop) or tap (phones).
const MENU = [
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
      { label: "Thinking with Machines", href: "/blue-pill#ai-work" },
    ],
  },
  { label: "Contact", href: "/contact", children: [] as { label: string; href: string }[] },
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
            if (item.children.length === 0) {
              return (
                <Link key={item.href} href={item.href} style={linkStyle} className={linkClass}>
                  {item.label}
                </Link>
              );
            }
            const open = openMenu === item.label;
            return (
              <div key={item.label} className="group relative">
                <button
                  type="button"
                  style={linkStyle}
                  aria-expanded={open}
                  aria-haspopup="true"
                  onClick={() => setOpenMenu(open ? null : item.label)}
                  className={`${linkClass} flex items-center gap-1.5`}
                >
                  {item.label}
                  <span aria-hidden className="text-[9px] opacity-70">▾</span>
                </button>
                <div
                  className={`${open ? "block" : "hidden"} absolute right-0 top-full z-50 mt-2 min-w-[220px] rounded-md border border-line bg-bg/95 py-2 shadow-lg backdrop-blur-md group-hover:block`}
                >
                  {item.children.map((child) => (
                    <Link
                      key={child.href}
                      href={child.href}
                      onClick={() => setOpenMenu(null)}
                      className="block whitespace-nowrap px-4 py-2 font-sans text-[12px] uppercase tracking-[0.1em] text-fg/80 transition-colors hover:text-fg sm:text-[13px]"
                    >
                      {child.label}
                    </Link>
                  ))}
                </div>
              </div>
            );
          })}
        </nav>
      </div>
    </header>
  );
}
