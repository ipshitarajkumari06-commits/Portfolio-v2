"use client";

import { useLayoutEffect } from "react";
import { usePathname } from "next/navigation";

// Every page change starts at the top, unless the URL names a section (#...), which the section's own landing handles.
// The browser's scroll restoration is turned off so it can't reopen a page at an old position.
export default function RouteScrollReset() {
  const pathname = usePathname();

  useLayoutEffect(() => {
    if ("scrollRestoration" in window.history) window.history.scrollRestoration = "manual";
  }, []);

  useLayoutEffect(() => {
    if (window.location.hash) return;
    const root = document.documentElement;
    const prev = root.style.scrollBehavior;
    root.style.scrollBehavior = "auto";
    window.scrollTo(0, 0);
    root.style.scrollBehavior = prev;
  }, [pathname]);

  return null;
}
