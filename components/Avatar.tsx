"use client";

import { useEffect, useRef } from "react";

/**
 * Illustrated avatar of Aya — curly, frizzy hair with a middle part, and round glasses.
 * The eyes follow the mouse and blink now and then; on touch screens
 * (no mouse) they look around on their own.
 *
 * To tweak the look, change COLORS, HAIR_OUTLINE (hair volume) or RINGLETS (curl texture).
 * Coordinates are in the 200 × 210 drawing.
 */
const COLORS = {
  line: "#161412",
  skin: "#F6E7DA",
  hair: "#2B1E17",
  hairShine: "#5A3E30",
  frames: "#161412",
  top: "var(--accent)",
  cheek: "var(--accent)",
};

/** Hair outline (clockwise, from the left shoulder). The edge is roughened into small frizzy bumps. */
const HAIR_OUTLINE: [number, number][] = [
  [44, 190], [30, 160], [26, 126], [30, 92], [42, 62], [62, 38], [88, 26], [112, 26], [138, 38], [158, 62], [170, 92], [174, 126], [170, 160], [156, 190],
];

/** Builds a closed path whose edge has small irregular bumps (frizz) instead of big round curls. */
function frizzyPath(points: [number, number][]) {
  const cx = 100, cy = 110;
  let d = `M${points[0][0]} ${points[0][1]}`;
  let k = 0;
  for (let i = 0; i < points.length - 1; i++) {
    const [x1, y1] = points[i], [x2, y2] = points[i + 1];
    const len = Math.hypot(x2 - x1, y2 - y1);
    const n = Math.max(2, Math.round(len / 9));
    for (let j = 1; j <= n; j++) {
      const t0 = (j - 1) / n, t1 = j / n, tm = (t0 + t1) / 2;
      const ex = x1 + (x2 - x1) * t1, ey = y1 + (y2 - y1) * t1;
      const mx = x1 + (x2 - x1) * tm, my = y1 + (y2 - y1) * tm;
      const ox = mx - cx, oy = my - cy, ol = Math.hypot(ox, oy) || 1;
      const amp = 3 + ((k * 37) % 5); // 3..7, deterministic
      k++;
      d += ` Q${(mx + (ox / ol) * amp).toFixed(1)} ${(my + (oy / ol) * amp).toFixed(1)} ${ex.toFixed(1)} ${ey.toFixed(1)}`;
    }
  }
  return d + " Q100 200 44 190 Z";
}
const HAIR_PATH = frizzyPath(HAIR_OUTLINE);

/** Ringlets: wavy strands drawn on the hair for texture. [x, y, length, direction] */
const RINGLETS: [number, number, number, number][] = [
  [40, 96, 70, 1], [52, 112, 64, 1], [36, 132, 44, 1], [160, 96, 70, -1], [148, 112, 64, -1], [164, 132, 44, -1],
  [74, 44, 26, 1], [126, 44, 26, -1],
];
function ringlet([x, y, len, dir]: [number, number, number, number]) {
  const step = 8;
  let d = `M${x} ${y}`;
  for (let i = 0; i < len / step; i++) d += ` q${5 * dir * (i % 2 ? -1 : 1)} ${step / 2} 0 ${step}`;
  return d;
}

export default function Avatar({ className = "" }: { className?: string }) {
  const root = useRef<SVGSVGElement>(null);
  const pupils = useRef<SVGGElement>(null);
  const eyes = useRef<SVGGElement>(null);

  // Eyes follow the pointer (or wander on touch screens).
  useEffect(() => {
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    let frame = 0;
    let target = { x: 0, y: 0 };
    const MAX = 3.4;
    const apply = () => {
      frame = 0;
      if (pupils.current) pupils.current.style.transform = `translate(${target.x}px, ${target.y}px)`;
    };
    const look = (cx: number, cy: number) => {
      const r = root.current?.getBoundingClientRect();
      if (!r) return;
      const dx = cx - (r.left + r.width * 0.5), dy = cy - (r.top + r.height * 0.53);
      const d = Math.hypot(dx, dy) || 1;
      const k = Math.min(d / 160, 1) * MAX;
      target = { x: (dx / d) * k, y: (dy / d) * k };
      if (!frame) frame = requestAnimationFrame(apply);
    };
    const onMove = (e: PointerEvent) => look(e.clientX, e.clientY);
    window.addEventListener("pointermove", onMove);

    let wander: ReturnType<typeof setInterval> | undefined;
    if (window.matchMedia("(hover: none)").matches) {
      wander = setInterval(() => {
        const a = Math.random() * Math.PI * 2, k = Math.random() * MAX;
        target = Math.random() < 0.3 ? { x: 0, y: 0 } : { x: Math.cos(a) * k, y: Math.sin(a) * k };
        if (!frame) frame = requestAnimationFrame(apply);
      }, 1800);
    }
    return () => { window.removeEventListener("pointermove", onMove); if (wander) clearInterval(wander); if (frame) cancelAnimationFrame(frame); };
  }, []);

  // Blink every few seconds, sometimes twice.
  useEffect(() => {
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    let t: ReturnType<typeof setTimeout>;
    const blinkOnce = (then?: () => void) => {
      eyes.current?.classList.add("blink");
      setTimeout(() => { eyes.current?.classList.remove("blink"); then?.(); }, 130);
    };
    const loop = () => {
      t = setTimeout(() => {
        if (Math.random() < 0.25) blinkOnce(() => setTimeout(() => blinkOnce(loop), 160));
        else blinkOnce(loop);
      }, 2400 + Math.random() * 3200);
    };
    loop();
    return () => clearTimeout(t);
  }, []);

  const c = COLORS;
  return (
    <svg ref={root} className={`avatar-svg ${className}`} viewBox="0 0 200 210" role="img" aria-label="Aya">
      {/* curly hair, behind */}
      <path d={HAIR_PATH} fill={c.hair} stroke={c.line} strokeWidth="3" strokeLinejoin="round" />
      <g fill="none" stroke={c.hairShine} strokeWidth="2.2" strokeLinecap="round">
        {RINGLETS.map((r, i) => <path key={i} d={ringlet(r)} />)}
      </g>
      {/* top */}
      <path d="M26 210 C30 178 62 168 100 168 C138 168 170 178 174 210 Z" fill={c.top} stroke={c.line} strokeWidth="3" strokeLinejoin="round" />
      {/* neck */}
      <path d="M87 148 L87 170 Q100 181 113 170 L113 148 Z" fill={c.skin} stroke={c.line} strokeWidth="3" strokeLinejoin="round" />
      {/* face */}
      <ellipse cx="100" cy="114" rx="42" ry="47" fill={c.skin} stroke={c.line} strokeWidth="3" />
      {/* parted curly fringe */}
      <path d="M57 112 C48 70 78 56 100 64 C122 56 152 70 143 112 C140 96 132 86 120 82 C114 90 106 92 101 80 C96 92 86 94 80 84 C68 88 60 98 57 112 Z" fill={c.hair} stroke={c.line} strokeWidth="3" strokeLinejoin="round" />
      <g fill="none" stroke={c.hairShine} strokeWidth="2" strokeLinecap="round">
        <path d="M70 76 q6 -6 12 -2" />
        <path d="M118 72 q7 -4 12 2" />
      </g>
      {/* ringlets falling at the temples */}
      <g fill="none" stroke={c.line} strokeWidth="2.6" strokeLinecap="round">
        <path d="M58 108 q-5 5 0 10 q5 5 0 10 q-5 5 0 10" />
        <path d="M142 108 q5 5 0 10 q-5 5 0 10 q5 5 0 10" />
      </g>
      {/* cheeks */}
      <ellipse cx="72" cy="134" rx="7" ry="4" fill={c.cheek} opacity="0.22" />
      <ellipse cx="128" cy="134" rx="7" ry="4" fill={c.cheek} opacity="0.22" />
      {/* brows */}
      <path d="M71 98 Q80 93 89 96" fill="none" stroke={c.line} strokeWidth="3" strokeLinecap="round" />
      <path d="M111 96 Q120 93 129 98" fill="none" stroke={c.line} strokeWidth="3" strokeLinecap="round" />
      {/* eyes */}
      <g ref={eyes} className="eyes">
        <ellipse cx="81" cy="116" rx="7.5" ry="8.5" fill="#fff" />
        <ellipse cx="119" cy="116" rx="7.5" ry="8.5" fill="#fff" />
        <g ref={pupils} className="pupils">
          <circle cx="81" cy="116.5" r="4.4" fill={c.line} />
          <circle cx="119" cy="116.5" r="4.4" fill={c.line} />
          <circle cx="82.5" cy="114.7" r="1.3" fill="#fff" />
          <circle cx="120.5" cy="114.7" r="1.3" fill="#fff" />
        </g>
      </g>
      {/* glasses */}
      <g fill="none" stroke={c.frames} strokeWidth="3.2" strokeLinecap="round">
        <circle cx="81" cy="116" r="14" fill="rgba(255,255,255,0.12)" />
        <circle cx="119" cy="116" r="14" fill="rgba(255,255,255,0.12)" />
        <path d="M95 114 Q100 110 105 114" />
        <path d="M67 113 L58 109" />
        <path d="M133 113 L142 109" />
      </g>
      {/* nose & mouth */}
      <path d="M100 124 Q97 131 101 133" fill="none" stroke={c.line} strokeWidth="2.5" strokeLinecap="round" />
      <path d="M88 143 Q100 152 112 143" fill="none" stroke={c.line} strokeWidth="3" strokeLinecap="round" />
    </svg>
  );
}
