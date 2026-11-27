"use client";

import { useEffect, useRef } from "react";

/**
 * Illustrated avatar: the eyes follow the mouse and blink now and then.
 * On touch screens (no mouse) the eyes look around on their own.
 *
 * This is a PLACEHOLDER face. To make it look like you, adjust the colours
 * below (hair, skin, top) and the hair paths — or replace the drawing with an
 * illustration of you, keeping the two <g className="eye"> groups and the
 * `pupils` ref so the animation keeps working.
 */
const COLORS = {
  line: "#161412",
  skin: "#FBF7F3",
  hair: "#2B211C",
  top: "var(--accent)",
  cheek: "var(--accent)",
};

export default function Avatar({ className = "" }: { className?: string }) {
  const root = useRef<SVGSVGElement>(null);
  const pupils = useRef<SVGGElement>(null);
  const eyes = useRef<SVGGElement>(null);

  // Eyes follow the pointer (or wander on touch screens).
  useEffect(() => {
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    let frame = 0;
    let target = { x: 0, y: 0 };
    const MAX = 3.6;
    const apply = () => {
      frame = 0;
      if (pupils.current) pupils.current.style.transform = `translate(${target.x}px, ${target.y}px)`;
    };
    const look = (cx: number, cy: number) => {
      const r = root.current?.getBoundingClientRect();
      if (!r) return;
      const ex = r.left + r.width * 0.5;
      const ey = r.top + r.height * 0.5;
      const dx = cx - ex, dy = cy - ey;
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
      {/* hair, back */}
      <path d="M40 118 C36 26 164 26 160 118 L168 180 Q100 196 32 180 Z" fill={c.hair} stroke={c.line} strokeWidth="3" strokeLinejoin="round" />
      {/* top */}
      <path d="M26 210 C30 176 62 166 100 166 C138 166 170 176 174 210 Z" fill={c.top} stroke={c.line} strokeWidth="3" strokeLinejoin="round" />
      {/* neck */}
      <path d="M86 146 L86 168 Q100 180 114 168 L114 146 Z" fill={c.skin} stroke={c.line} strokeWidth="3" strokeLinejoin="round" />
      {/* ears */}
      <ellipse cx="54" cy="112" rx="8" ry="11" fill={c.skin} stroke={c.line} strokeWidth="3" />
      <ellipse cx="146" cy="112" rx="8" ry="11" fill={c.skin} stroke={c.line} strokeWidth="3" />
      {/* face */}
      <ellipse cx="100" cy="106" rx="46" ry="52" fill={c.skin} stroke={c.line} strokeWidth="3" />
      {/* fringe */}
      <path d="M52 110 C44 32 156 32 148 110 C140 86 120 76 102 74 C90 88 72 98 52 110 Z" fill={c.hair} stroke={c.line} strokeWidth="3" strokeLinejoin="round" />
      {/* cheeks */}
      <ellipse cx="72" cy="128" rx="7" ry="4" fill={c.cheek} opacity="0.22" />
      <ellipse cx="128" cy="128" rx="7" ry="4" fill={c.cheek} opacity="0.22" />
      {/* brows */}
      <path d="M72 96 Q81 91 90 95" fill="none" stroke={c.line} strokeWidth="3" strokeLinecap="round" />
      <path d="M110 95 Q119 91 128 96" fill="none" stroke={c.line} strokeWidth="3" strokeLinecap="round" />
      {/* eyes */}
      <g ref={eyes} className="eyes">
        <g className="eye">
          <ellipse cx="81" cy="112" rx="8.5" ry="9.5" fill="#fff" stroke={c.line} strokeWidth="2.5" />
        </g>
        <g className="eye">
          <ellipse cx="119" cy="112" rx="8.5" ry="9.5" fill="#fff" stroke={c.line} strokeWidth="2.5" />
        </g>
        <g ref={pupils} className="pupils">
          <circle cx="81" cy="112.5" r="4.6" fill={c.line} />
          <circle cx="119" cy="112.5" r="4.6" fill={c.line} />
          <circle cx="82.6" cy="110.6" r="1.4" fill="#fff" />
          <circle cx="120.6" cy="110.6" r="1.4" fill="#fff" />
        </g>
      </g>
      {/* nose & mouth */}
      <path d="M100 118 Q97 126 101 128" fill="none" stroke={c.line} strokeWidth="2.5" strokeLinecap="round" />
      <path d="M88 138 Q100 148 112 138" fill="none" stroke={c.line} strokeWidth="3" strokeLinecap="round" />
    </svg>
  );
}
