"use client";

import { useEffect, useState } from "react";
import { IconArrow } from "./ui";

const ROMAN = ["I", "II", "III", "IV", "V", "VI"];

export type CaseChapter = { title: string; line: string; detail: string; link?: [string, string] };
export type CaseData = {
  kicker?: string;
  headline: string;
  tags: string[];
  category: string;
  year: string;
  role: string;
  roleText: string;
  chapters: CaseChapter[];
};
export type CaseSlide = { image?: string; video?: string; caption: string; wide?: boolean; device?: boolean };

/**
 * Case study block: a headline and "what I learned" pills, a bar with the product and its link,
 * then one readable card per chapter. A chapter with `slides` gets a "See the demo" button that
 * opens its screens or video in a lightbox, at a size where they stay sharp.
 */
export default function CaseStudy({
  id, title, data, slides, link, className = "", demoBg, learnedLabel = "", tagKeys = [], onTag, isShared, demoLabel = "See the demo", closeLabel = "Close",
}: {
  id: string;
  title: string;
  data: CaseData;
  slides: Record<number, CaseSlide[]>;
  link?: [string, string];
  className?: string;
  demoBg: string;
  /** Optional image (e.g. app icon) shown on presentation slides. */
  cover?: string;
  /** When true the cover fills the background instead of showing as a small icon. */
  coverWide?: boolean;
  /** Label shown before the "what I learned" pills. */
  learnedLabel?: string;
  /** Filter key per pill (same order as data.tags). */
  tagKeys?: (string | null)[];
  onTag?: (key: string) => void;
  isShared?: (key: string) => boolean;
  demoLabel?: string;
  closeLabel?: string;
}) {
  // Reading first: every chapter is a readable card; its demo opens on demand in a lightbox.
  const [open, setOpen] = useState<number | null>(null);
  const [step, setStep] = useState(0);
  const screens = open === null ? [] : slides[open] ?? [];

  useEffect(() => { setStep(0); }, [open]);
  useEffect(() => {
    if (open === null) return;
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") setOpen(null);
      if (e.key === "ArrowRight" && screens.length > 1) setStep((s) => (s + 1) % screens.length);
      if (e.key === "ArrowLeft" && screens.length > 1) setStep((s) => (s - 1 + screens.length) % screens.length);
    };
    document.addEventListener("keydown", onKey);
    document.body.style.overflow = "hidden";
    return () => { document.removeEventListener("keydown", onKey); document.body.style.overflow = ""; };
  }, [open, screens.length]);

  return (
    <section id={id} className={`case2 ${className}`} aria-label={title}>
      <div className="case2-top">
        {data.kicker && <span className="lab case2-kicker">{data.kicker}</span>}
        <h2 className="case2-headline">{data.headline}</h2>
        <div className="case2-tags learned" aria-label={learnedLabel}>
          <span className="learned-lab">{learnedLabel}</span>
          {data.tags.map((t, k) => {
            const key = tagKeys[k];
            return key && onTag && isShared?.(key) ? (
              <button key={t} className="learned-pill link" onClick={() => onTag(key)} title={t}>{t} <span aria-hidden="true">→</span></button>
            ) : (
              <span key={t} className="learned-pill">{t}</span>
            );
          })}
        </div>
      </div>

      <div className="case3-bar">
        <div>
          <div className="case3-title">{title}</div>
          <div className="case3-cat">{data.category}</div>
        </div>
        {link && (
          <a className="case2-cta" href={link[0]} target="_blank" rel="noreferrer">
            <span className="case2-cta-icon"><IconArrow /></span>{link[1].replace(" ↗", "")}
          </a>
        )}
      </div>

      <ol className="case3-grid">
        {data.chapters.map((c, k) => (
          <li key={c.title} className="case3-card">
            <span className="serif case3-roman">{ROMAN[k]}.</span>
            <h3 className="case3-h">{c.title}</h3>
            <p className="case3-line">{c.line}</p>
            <p className="case3-detail">{c.detail}</p>
            <div className="case3-foot">
              {slides[k]?.length ? (
                <button className="case3-demo" onClick={() => setOpen(k)}>
                  <span className="case3-play" aria-hidden="true">▶</span>{demoLabel}
                </button>
              ) : null}
              {c.link && <a className="case2-chlink" href={c.link[0]} target="_blank" rel="noreferrer">{c.link[1]}</a>}
            </div>
          </li>
        ))}
      </ol>

      {open !== null && screens.length > 0 && (
        <div className="case3-lightbox" role="dialog" aria-modal="true" aria-label={`${title} · ${data.chapters[open].title}`} onClick={() => setOpen(null)}>
          <div className="case3-panel" style={{ background: demoBg }} onClick={(e) => e.stopPropagation()}>
            <button className="case3-close" aria-label={closeLabel} onClick={() => setOpen(null)}>×</button>
            <div className="case3-stage">
              {screens.map((s, k) => (
                s.video ? (
                  <video key={s.video + k} src={s.video} className={`case3-media ${s.wide ? "wide" : ""} ${s.device ? "device" : ""}`}
                    style={{ display: k === step ? "block" : "none" }} loop muted playsInline autoPlay
                    {...(s.device ? {} : { controls: true })} />
                ) : (
                  <img key={s.image! + k} src={s.image} alt={s.caption} className={`case3-media ${s.wide ? "wide" : ""}`}
                    style={{ display: k === step ? "block" : "none" }} />
                )
              ))}
            </div>
            <div className="case3-cap">
              <span><b>{ROMAN[open]}. {data.chapters[open].title}</b>{screens.length > 1 && <> · {step + 1}/{screens.length} {screens[step]?.caption}</>}</span>
              {screens.length > 1 && (
                <span className="case2-stepbtns">
                  <button aria-label="Previous screen" onClick={() => setStep((step - 1 + screens.length) % screens.length)}>‹</button>
                  <button aria-label="Next screen" onClick={() => setStep((step + 1) % screens.length)}>›</button>
                </span>
              )}
            </div>
          </div>
        </div>
      )}
    </section>
  );
}
