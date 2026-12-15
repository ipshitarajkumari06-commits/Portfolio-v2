"use client";

import { useEffect, useRef } from "react";
import type { MotionValue } from "framer-motion";

// One orb made of dots. The dots are SVG, so they stay sharp when the circle
// they sit in is scaled up. The circle and the dots grow together as one unit.
// The dots form a single sphere that breathes and turns, like Siri's orb while it listens.

const N = 420;
const SHAPE_COUNT = 1;
const SEGMENT = 2.4;
const GOLDEN = 2.399963229728653;
const SVG_NS = "http://www.w3.org/2000/svg";

// Points on a sphere, spread evenly.
function sphere(i: number): [number, number, number] {
  const y = 1 - (i / (N - 1)) * 2;
  const r = Math.sqrt(1 - y * y);
  const th = GOLDEN * i;
  return [Math.cos(th) * r, y, Math.sin(th) * r];
}

function buildShapes(): Float32Array[] {
  const makers = [sphere];
  return makers.map((make) => {
    const arr = new Float32Array(N * 3);
    for (let i = 0; i < N; i++) {
      const [x, y, z] = make(i);
      arr[i * 3] = x * 0.85;
      arr[i * 3 + 1] = y * 0.85;
      arr[i * 3 + 2] = z * 0.85;
    }
    return arr;
  });
}

const clamp01 = (v: number) => Math.min(1, Math.max(0, v));
const easeInOut = (t: number) => (t < 0.5 ? 4 * t * t * t : 1 - Math.pow(-2 * t + 2, 3) / 2);

export default function NeuronOrb({ opacity }: { opacity: MotionValue<number> }) {
  const ref = useRef<SVGSVGElement>(null);

  useEffect(() => {
    const svg = ref.current;
    if (!svg) return;

    // One SVG circle per dot, created once and updated each frame.
    const dots: SVGCircleElement[] = [];
    for (let i = 0; i < N; i++) {
      const c = document.createElementNS(SVG_NS, "circle");
      svg.appendChild(c);
      dots.push(c);
    }

    const shapes = buildShapes();
    const pts = new Float32Array(N * 3);
    const start = performance.now();
    let raf = 0;

    const frame = (now: number) => {
      raf = requestAnimationFrame(frame);
      if (opacity.get() < 0.02) return;

      // A frame can carry a timestamp from just before the effect started, so clamp at zero.
      const t = Math.max(0, (now - start) / 1000);
      const idx = ((Math.floor(t / SEGMENT) % SHAPE_COUNT) + SHAPE_COUNT) % SHAPE_COUNT;
      const nxt = (idx + 1) % SHAPE_COUNT;
      const u = (t % SEGMENT) / SEGMENT;
      const k = easeInOut(clamp01((u - 0.55) / 0.45));
      const A = shapes[idx];
      const B = shapes[nxt];

      // Dots slide along the shell: direction blends, and the radius blends separately,
      // so the orb keeps its body mid-morph instead of collapsing toward the centre.
      for (let i = 0; i < N; i++) {
        const j = i * 3;
        const ax0 = A[j], ay0 = A[j + 1], az0 = A[j + 2];
        const bx0 = B[j], by0 = B[j + 1], bz0 = B[j + 2];
        const la = Math.hypot(ax0, ay0, az0);
        const lb = Math.hypot(bx0, by0, bz0);
        const vx = ax0 + (bx0 - ax0) * k;
        const vy = ay0 + (by0 - ay0) * k;
        const vz = az0 + (bz0 - az0) * k;
        const lv = Math.hypot(vx, vy, vz) || 1;
        const l = la + (lb - la) * k;
        const jit = 0.015 * Math.sin(t * 2.2 + i * 1.7);
        pts[j] = (vx / lv) * l + jit;
        pts[j + 1] = (vy / lv) * l + jit;
        pts[j + 2] = (vz / lv) * l + jit;
      }

      // Slow spin, with a gentle tilt.
      const ay = t * 0.3;
      const ax = 0.3 + Math.sin(t * 0.5) * 0.12;
      const cy = Math.cos(ay);
      const sy = Math.sin(ay);
      const cx = Math.cos(ax);
      const sx = Math.sin(ax);

      const f = 4;
      const R = 0.95; // viewBox units: the dots reach the circle's edge
      for (let i = 0; i < N; i++) {
        const j = i * 3;
        const x = pts[j];
        const y = pts[j + 1];
        const z = pts[j + 2];
        const x1 = x * cy + z * sy;
        const z1 = -x * sy + z * cy;
        const y2 = y * cx - z1 * sx;
        const z2 = y * sx + z1 * cx;
        const sc = f / (f - z2);
        const d = clamp01((z2 + 1) / 2);
        const c = dots[i];
        c.setAttribute("cx", (x1 * sc * R).toFixed(4));
        c.setAttribute("cy", (y2 * sc * R).toFixed(4));
        c.setAttribute("r", (0.011 + 0.01 * d).toFixed(4));
        // Front dots are cream, back dots are maroon.
        const rr = Math.round(243 * d + 194 * (1 - d));
        const gg = Math.round(237 * d + 86 * (1 - d));
        const bb = Math.round(224 * d + 110 * (1 - d));
        c.setAttribute("fill", `rgba(${rr},${gg},${bb},${(0.35 + 0.6 * d).toFixed(2)})`);
      }
    };

    raf = requestAnimationFrame(frame);
    return () => {
      cancelAnimationFrame(raf);
      dots.forEach((c) => c.remove());
    };
  }, [opacity]);

  return <svg ref={ref} viewBox="-1 -1 2 2" aria-hidden="true" className="pointer-events-none absolute inset-0 h-full w-full overflow-visible" />;
}
