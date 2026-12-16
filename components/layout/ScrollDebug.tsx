"use client";

import { useEffect, useState } from "react";

// Debug panel for finding what moves the page while scrolling. It only runs when the URL has ?debug=scroll,
// so the live site is unchanged for everyone else. It logs every programmatic scrollTo with the code that called it,
// and every change of scroll direction with the position.
export default function ScrollDebug() {
  const [on, setOn] = useState(false);
  const [lines, setLines] = useState<string[]>([]);

  useEffect(() => {
    if (new URLSearchParams(window.location.search).get("debug") !== "scroll") return;
    setOn(true);

    const add = (msg: string) => {
      const t = new Date().toLocaleTimeString([], { hour12: false, minute: "2-digit", second: "2-digit" });
      const line = `${t} ${msg}`;
      console.log("[scroll-debug]", line);
      setLines((prev) => [line, ...prev].slice(0, 14));
    };

    const orig = window.scrollTo.bind(window);
    const patched = function (this: unknown, ...args: unknown[]) {
      const stack = (new Error().stack || "").split("\n").slice(2, 4).map((s) => s.trim().replace(/^at /, "").replace(/\(.*\/([^/]+)\)$/, "($1)"));
      const a = args[0] as ScrollToOptions | number | undefined;
      const target = typeof a === "number" ? `y=${a}` : a && typeof a === "object" ? `top=${a.top} ${a.behavior ?? ""}` : "";
      add(`SCROLLTO ${target} from ${stack.join(" < ")}`);
      return (orig as (...x: unknown[]) => void)(...args);
    };
    window.scrollTo = patched as typeof window.scrollTo;

    let lastY = window.scrollY;
    let dir = 0;
    const onScroll = () => {
      const y = window.scrollY;
      const d = y > lastY ? 1 : y < lastY ? -1 : 0;
      if (d !== 0 && d !== dir && Math.abs(y - lastY) > 0) {
        add(`DIR ${d > 0 ? "down" : "UP"} at y=${Math.round(y)} (was ${Math.round(lastY)})`);
        dir = d;
      }
      lastY = y;
    };
    window.addEventListener("scroll", onScroll, { passive: true });

    return () => {
      window.scrollTo = orig as typeof window.scrollTo;
      window.removeEventListener("scroll", onScroll);
    };
  }, []);

  if (!on) return null;
  return (
    <div
      style={{ position: "fixed", left: 4, right: 4, bottom: 4, zIndex: 9999, maxHeight: "40vh", overflow: "hidden", background: "rgba(0,0,0,0.85)", color: "#0f0", font: "10px/1.3 monospace", padding: 6, borderRadius: 6, pointerEvents: "none" }}
    >
      <div>scroll debug: y={Math.round(typeof window !== "undefined" ? window.scrollY : 0)}</div>
      {lines.map((l, i) => (
        <div key={i} style={{ whiteSpace: "nowrap", overflow: "hidden", textOverflow: "ellipsis" }}>
          {l}
        </div>
      ))}
    </div>
  );
}
