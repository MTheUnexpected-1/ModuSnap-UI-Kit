import React from 'react';
import { BaseEdge, useStore, type EdgeProps } from '@xyflow/react';

/*
 * DeterministicSmartEdge — Strict orthogonal (Manhattan) edge routing.
 * ALL segments are strictly horizontal or vertical (90° turns only).
 * Every candidate path is validated against ALL node bounding boxes.
 */

type Pt = { x: number; y: number };
type Rc = { l: number; r: number; t: number; b: number };

const GAP = 32;
const PAD = 24;
const LANE = 18;
const CR = 6;

/* ── Geometry ── */

function segHit(ax: number, ay: number, bx: number, by: number, r: Rc): boolean {
  if (Math.abs(ay - by) < 0.5) {
    const lo = Math.min(ax, bx), hi = Math.max(ax, bx);
    return ay > r.t && ay < r.b && hi > r.l && lo < r.r;
  }
  const lo = Math.min(ay, by), hi = Math.max(ay, by);
  return ax > r.l && ax < r.r && hi > r.t && lo < r.b;
}

function ok(pts: Pt[], rcs: Rc[]): boolean {
  for (let i = 0; i < pts.length - 1; i++) {
    const a = pts[i]!, b = pts[i + 1]!;
    for (const r of rcs) {
      if (segHit(a.x, a.y, b.x, b.y, r)) return false;
    }
  }
  return true;
}

function exp(r: Rc, p: number): Rc {
  return { l: r.l - p, r: r.r + p, t: r.t - p, b: r.b + p };
}

function h(s: string): number {
  let v = 0;
  for (let i = 0; i < s.length; i++) { v = ((v << 5) - v) + s.charCodeAt(i); v |= 0; }
  return Math.abs(v);
}

/* ── Routing ── */

function buildRoute(
  sx: number, sy: number, tx: number, ty: number,
  B: Rc[], lane: number
): Pt[] {
  const off = ((lane % 5) - 2) * LANE;
  const ex = sx + GAP;
  const en = tx - GAP;

  // ─── LEFT → RIGHT ───
  if (ex < en - 5) {
    // 1) Try Z-paths scanning from center outward
    const mid = (ex + en) / 2;
    for (let d = 0; d <= 500; d += 12) {
      for (const s of d === 0 ? [0] : [d, -d]) {
        const vx = mid + off + s;
        if (vx <= ex || vx >= en) continue;
        const p: Pt[] = [
          { x: sx, y: sy }, { x: vx, y: sy }, { x: vx, y: ty }, { x: tx, y: ty }
        ];
        if (ok(p, B)) return p;
      }
    }

    // 2) Try L-paths
    const lp: Pt[] = [
      { x: sx, y: sy }, { x: ex, y: sy }, { x: ex, y: ty }, { x: tx, y: ty }
    ];
    if (ok(lp, B)) return lp;

    const rp: Pt[] = [
      { x: sx, y: sy }, { x: en, y: sy }, { x: en, y: ty }, { x: tx, y: ty }
    ];
    if (ok(rp, B)) return rp;

    // 3) Route AROUND — find all blockers in corridor
    return detour(sx, sy, tx, ty, ex, en, B, off);
  }

  // ─── RIGHT → LEFT / SAME (U-turn) ───
  return uTurn(sx, sy, tx, ty, B, off);
}

function detour(
  sx: number, sy: number, tx: number, ty: number,
  ex: number, en: number, B: Rc[], off: number
): Pt[] {
  // Compute combined bounding box of ALL blockers between source & target
  let bT = Infinity, bB = -Infinity, bL = Infinity, bR = -Infinity;
  const minY = Math.min(sy, ty), maxY = Math.max(sy, ty);
  const minX = Math.min(sx, tx) - 60, maxX = Math.max(sx, tx) + 60;

  for (const r of B) {
    if (r.r > minX && r.l < maxX && r.b > minY - 150 && r.t < maxY + 150) {
      bT = Math.min(bT, r.t);
      bB = Math.max(bB, r.b);
      bL = Math.min(bL, r.l);
      bR = Math.max(bR, r.r);
    }
  }

  if (bT === Infinity) {
    return [{ x: sx, y: sy }, { x: ex, y: sy }, { x: ex, y: ty }, { x: tx, y: ty }];
  }

  const lx = Math.min(ex, bL - 20);
  const rx = Math.max(en, bR + 20);

  // Try above, below, far-above, far-below with increasing margins
  for (const margin of [18, 40, 70, 100]) {
    const ay = bT - margin + off * 0.3;
    const ap: Pt[] = [
      { x: sx, y: sy }, { x: lx, y: sy }, { x: lx, y: ay },
      { x: rx, y: ay }, { x: rx, y: ty }, { x: tx, y: ty }
    ];
    if (ok(ap, B)) return ap;

    const by = bB + margin + off * 0.3;
    const bp: Pt[] = [
      { x: sx, y: sy }, { x: lx, y: sy }, { x: lx, y: by },
      { x: rx, y: by }, { x: rx, y: ty }, { x: tx, y: ty }
    ];
    if (ok(bp, B)) return bp;
  }

  // Last resort: massive detour
  const y = bT - 120 + off * 0.2;
  return [
    { x: sx, y: sy }, { x: bL - 40, y: sy }, { x: bL - 40, y },
    { x: bR + 40, y }, { x: bR + 40, y: ty }, { x: tx, y: ty }
  ];
}

function uTurn(
  sx: number, sy: number, tx: number, ty: number,
  B: Rc[], off: number
): Pt[] {
  const ex = sx + GAP + 30;
  const en = tx - GAP - 30;

  let aT = Math.min(sy, ty), aB = Math.max(sy, ty);
  const hb = Math.max(Math.abs(ex), Math.abs(en)) + 200;
  for (const r of B) {
    if (r.l < hb && r.r > -hb) {
      aT = Math.min(aT, r.t);
      aB = Math.max(aB, r.b);
    }
  }

  for (const margin of [35, 60, 90, 120]) {
    const ay = aT - margin + off * 0.3;
    const ap: Pt[] = [
      { x: sx, y: sy }, { x: ex, y: sy }, { x: ex, y: ay },
      { x: en, y: ay }, { x: en, y: ty }, { x: tx, y: ty }
    ];
    if (ok(ap, B)) return ap;

    const by = aB + margin + off * 0.3;
    const bp: Pt[] = [
      { x: sx, y: sy }, { x: ex, y: sy }, { x: ex, y: by },
      { x: en, y: by }, { x: en, y: ty }, { x: tx, y: ty }
    ];
    if (ok(bp, B)) return bp;
  }

  const y = aT - 150 + off * 0.2;
  return [
    { x: sx, y: sy }, { x: ex, y: sy }, { x: ex, y },
    { x: en, y }, { x: en, y: ty }, { x: tx, y: ty }
  ];
}

/* ── SVG path with rounded 90° corners ── */

function svg(pts: Pt[]): string {
  if (pts.length < 2) return '';
  const p: Pt[] = [pts[0]!];
  for (let i = 1; i < pts.length; i++) {
    const c = pts[i]!, prev = p[p.length - 1]!;
    if (Math.abs(c.x - prev.x) > 0.5 || Math.abs(c.y - prev.y) > 0.5) p.push(c);
  }
  if (p.length < 2) return '';
  if (p.length === 2) return `M ${p[0]!.x},${p[0]!.y} L ${p[1]!.x},${p[1]!.y}`;

  let d = `M ${p[0]!.x},${p[0]!.y}`;
  for (let i = 1; i < p.length - 1; i++) {
    const prev = p[i - 1]!, c = p[i]!, nxt = p[i + 1]!;
    const d1x = c.x - prev.x, d1y = c.y - prev.y;
    const d2x = nxt.x - c.x, d2y = nxt.y - c.y;
    const l1 = Math.sqrt(d1x * d1x + d1y * d1y);
    const l2 = Math.sqrt(d2x * d2x + d2y * d2y);
    const r = Math.min(CR, l1 * 0.4, l2 * 0.4);
    if (r < 1) { d += ` L ${c.x},${c.y}`; continue; }
    const u1x = l1 > 0 ? d1x / l1 : 0, u1y = l1 > 0 ? d1y / l1 : 0;
    const u2x = l2 > 0 ? d2x / l2 : 0, u2y = l2 > 0 ? d2y / l2 : 0;
    d += ` L ${c.x - u1x * r},${c.y - u1y * r}`;
    d += ` Q ${c.x},${c.y} ${c.x + u2x * r},${c.y + u2y * r}`;
  }
  d += ` L ${p[p.length - 1]!.x},${p[p.length - 1]!.y}`;
  return d;
}

/* ── Component ── */

export default function DeterministicSmartEdge(props: EdgeProps) {
  const graphNodes = useStore((s) => s.nodes);
  const identity = `${props.source}:${props.sourceHandleId || ''}->${props.target}:${props.targetHandleId || ''}`;
  const lane = h(identity) % 5;

  const rm = String((props.data as Record<string, unknown> | undefined)?.renderMode || 'orthogonal').toLowerCase();
  if (rm === 'hidden') return null;

  const sx = props.sourceX, sy = props.sourceY;
  const tx = props.targetX, ty = props.targetY;

  const B: Rc[] = [];
  for (const node of (graphNodes || [])) {
    if (String(node.id) === props.source || String(node.id) === props.target) continue;
    const a = node as any;
    const pos = a.positionAbsolute || node.position || { x: 0, y: 0 };
    const w = Number(node.measured?.width || node.width || 280);
    const ht = Number(node.measured?.height || node.height || 180);
    B.push(exp({ l: pos.x, r: pos.x + w, t: pos.y, b: pos.y + ht }, PAD));
  }

  const pts = buildRoute(sx, sy, tx, ty, B, lane);
  const d = svg(pts);

  return (
    <BaseEdge
      id={props.id}
      path={d}
      style={props.style}
      markerEnd={props.markerEnd}
      interactionWidth={props.interactionWidth}
    />
  );
}
