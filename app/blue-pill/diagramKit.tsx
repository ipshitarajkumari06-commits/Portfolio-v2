// Shared diagram parts for the Blue pill flows: rounded elbows and the raised keyed box.
// Same rules as AgentDiagram: straight runs, rounded elbows, one cyan and one butter accent.
import type { ReactNode } from "react";

type P = { x: number; y: number };

// Straight runs joined by rounded elbows.
export const route = (list: P[], r = 14) => {
  let d = `M ${list[0].x} ${list[0].y}`;
  for (let i = 1; i < list.length - 1; i++) {
    const p0 = list[i - 1], p1 = list[i], p2 = list[i + 1];
    const l1 = Math.hypot(p1.x - p0.x, p1.y - p0.y) || 1;
    const l2 = Math.hypot(p2.x - p1.x, p2.y - p1.y) || 1;
    const k = Math.min(r, l1 / 2, l2 / 2);
    const a = { x: p1.x - ((p1.x - p0.x) / l1) * k, y: p1.y - ((p1.y - p0.y) / l1) * k };
    const b = { x: p1.x + ((p2.x - p1.x) / l2) * k, y: p1.y + ((p2.y - p1.y) / l2) * k };
    d += ` L ${a.x} ${a.y} Q ${p1.x} ${p1.y} ${b.x} ${b.y}`;
  }
  const last = list[list.length - 1];
  return `${d} L ${last.x} ${last.y}`;
};

// A raised keyed box: a shadow, a dark base and a face, as on the agent diagram.
export function Slab({ x, y, w, h, rx = 12, fill, stroke, strokeWidth = 1.2 }: { x: number; y: number; w: number; h: number; rx?: number; fill: string; stroke: string; strokeWidth?: number }): ReactNode {
  return (
    <g>
      <rect x={x} y={y + 9} width={w} height={h} rx={rx} fill="#02060A" opacity="0.8" />
      <rect x={x} y={y + 6} width={w} height={h} rx={rx} fill="#0B1F2B" stroke={stroke} strokeWidth={strokeWidth} />
      <rect x={x} y={y} width={w} height={h} rx={rx} fill={fill} stroke={stroke} strokeWidth={strokeWidth} />
      <rect x={x + 6} y={y + 6} width={w - 12} height={h - 12} rx={Math.max(rx - 6, 4)} fill="none" stroke="rgba(255,255,255,0.12)" strokeWidth="1" />
    </g>
  );
}
