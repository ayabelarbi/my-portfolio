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
 * Case study block: a headline, then the demo on the left and the explanation on the right,
 * then one card per chapter. Clicking a chapter changes the demo.
 * A chapter with `slides` shows its screens one after the other; a chapter without
 * slides shows a presentation slide ("II — Rewards").
 */
export default function CaseStudy({
  id, title, data, slides, link, className = "", demoBg, cover, coverWide, learnedLabel = "", tagKeys = [], onTag, isShared,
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
}) {
  const [chapter, setChapter] = useState(0);
  const [step, setStep] = useState(0);
  // A chapter without its own media reuses the closest earlier one (then the first available),
  // so every chapter always shows a real image or video.
  const fallback = () => {
    for (let k = chapter - 1; k >= 0; k--) if (slides[k]?.length) return slides[k];
    return Object.values(slides).find((v) => v?.length) ?? [];
  };
  const screens = slides[chapter]?.length ? slides[chapter] : fallback();
  const ch = data.chapters[chapter];

  useEffect(() => { setStep(0); }, [chapter]);
  useEffect(() => {
    if (screens.length < 2 || window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    const t = setInterval(() => setStep((s) => (s + 1) % screens.length), 3200);
    return () => clearInterval(t);
  }, [screens.length, chapter]);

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

      <div className="case2-row">
        <div className="case2-demo" style={{ background: demoBg }}>
          <div className="case2-stage">
            {screens.length > 0 ? (
              <>
                <div className="case2-screens">
                {screens.map((s, k) => (
                  s.video ? (
                    <video key={s.video} src={s.video} className={`case2-shot ${s.wide ? "wide" : ""} ${s.device ? "device" : ""}`}
                      style={{ opacity: k === step ? 1 : 0, transform: `translateY(${k === step ? 0 : 10}px)` }}
                      aria-hidden={k !== step} loop muted playsInline autoPlay {...(s.device ? {} : { controls: true })} />
                  ) : (
                    <img key={s.image} src={s.image} alt={s.caption} className={`case2-shot ${s.wide ? "wide" : ""}`}
                      style={{ opacity: k === step ? 1 : 0, transform: `translateY(${k === step ? 0 : 10}px)` }} aria-hidden={k !== step} />
                  )
                ))}
                </div>
                {screens.length > 1 && <div className="case2-steps">
                  <span className="case2-stepnum">{step + 1}/{screens.length}</span>
                  <span className="case2-steplabel">{screens[step]?.caption}</span>
                  <span className="case2-stepbtns">
                    <button aria-label="Previous screen" onClick={() => setStep((step - 1 + screens.length) % screens.length)}>‹</button>
                    <button aria-label="Next screen" onClick={() => setStep((step + 1) % screens.length)}>›</button>
                  </span>
                </div>}
              </>
            ) : (
              <div className={`case2-slide ${cover ? "has-cover" : ""} ${coverWide ? "has-cover-wide" : ""}`} key={chapter}>
                {cover && <img src={cover} alt="" className={coverWide ? "case2-cover-wide" : "case2-cover"} />}
                <span className="serif case2-roman">{ROMAN[chapter]}</span>
              </div>
            )}
          </div>
          <div className="case2-meta">
            <div>
              <div className="case2-title">{title}</div>
              <div className="case2-cat">{data.category}</div>
            </div>
          </div>
        </div>

        <div className="case2-side">
          {/* Chapters live next to the demo they control: pick one, the demo on the left follows. */}
          <div className="case2-chapters" role="tablist" aria-label={title}>
            {data.chapters.map((c, k) => (
              <button key={c.title} role="tab" aria-selected={k === chapter} className="case2-chapter" onClick={() => setChapter(k)}>
                <span className="case2-chhead">
                  <span className="serif case2-chroman">{ROMAN[k]}.</span>
                  <span className="case2-chtext"><b>{c.title}</b><span>{c.line}</span></span>
                </span>
                {k === chapter && (
                  <span className="case2-chdetail">
                    {c.detail}
                    {c.link && (
                      <a className="case2-chlink" href={c.link[0]} target="_blank" rel="noreferrer" onClick={(e) => e.stopPropagation()}>{c.link[1]}</a>
                    )}
                  </span>
                )}
              </button>
            ))}
          </div>
          {link && (
            <div className="case2-role">
              <a className="case2-cta" href={link[0]} target="_blank" rel="noreferrer">
                <span className="case2-cta-icon"><IconArrow /></span>{link[1].replace(" ↗", "")}
              </a>
            </div>
          )}
        </div>
      </div>

    </section>
  );
}
