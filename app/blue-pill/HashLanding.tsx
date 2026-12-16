"use client";

import { useEffect } from "react";

// Lands the reader on the UN or AI section when they arrive from the nav. The intro and reels above
// settle after the first paint, so the jump is re-applied for a short time, until the reader touches or scrolls.
const IDS = ["un-work", "ai-work"];
const STEAL_EVENTS = ["touchstart", "wheel", "keydown", "mousedown"];

export default function HashLanding() {
  useEffect(() => {
    const id = window.location.hash.slice(1);
    if (!IDS.includes(id)) return;

    const land = () => document.getElementById(id)?.scrollIntoView({ block: "start", behavior: "instant" as ScrollBehavior });
    land();
    const started = Date.now();
    const timer = window.setInterval(() => {
      if (Date.now() - started > 2500) {
        stop();
        return;
      }
      land();
    }, 150);

    const stop = () => {
      window.clearInterval(timer);
      STEAL_EVENTS.forEach((e) => window.removeEventListener(e, stop));
    };
    STEAL_EVENTS.forEach((e) => window.addEventListener(e, stop, { passive: true }));
    return stop;
  }, []);

  return null;
}
