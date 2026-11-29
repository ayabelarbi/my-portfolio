"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import { GNOSIS_FLOW, IMAGES, LINKS, type Dict, type ExperienceId } from "@/lib/content";
import { useShell } from "./Shell";
import { Img } from "./ui";

/** Highlights the card whose id is in the URL hash (/experience#gnosis). */
function useFocus() {
  const [focus, setFocus] = useState<string>("");
  useEffect(() => {
    const read = () => {
      const id = decodeURIComponent(window.location.hash.slice(1));
      setFocus(id);
      if (id) requestAnimationFrame(() => document.getElementById(id)?.scrollIntoView({ behavior: "smooth", block: "center" }));
    };
    read();
    window.addEventListener("hashchange", read);
    return () => window.removeEventListener("hashchange", read);
  }, []);
  return focus;
}

function SubHead({ title, count, years, L }: { title: string; count: number; years: string; L: Dict }) {
  return (
    <div className="sub-head">
      <Link className="tb" style={{ background: "var(--soft)" }} href="/">{L.home}</Link>
      <h1 className="serif" style={{ fontSize: 32, margin: 0, fontWeight: 400 }}>{title} <span className="accent">· {count}</span></h1>
      <span className="muted" style={{ fontSize: 13 }}>{years}</span>
    </div>
  );
}

export function Experience() {
  const { L, lang } = useShell();
  const focus = useFocus();
  const items: { id: ExperienceId; lab: string; title: string; text: string; extra?: string; link?: [string, string] }[] = [
    { id: "vebetter", lab: L.veLab, title: "VeBetterDAO", text: L.veText, link: [LINKS.vebetterdao, L.veLink] },
    { id: "dusa", lab: L.dusaLab, title: "Dusa Labs", text: L.dusaText, link: [LINKS.dusa, L.dusaLink] },
    { id: "freelance", lab: L.freeLab, title: L.freeTitle, text: L.freeText },
  ];
  const f = (id: string) => (focus === id ? " focus" : "");
  return (
    <>
      <SubHead title={L.exp} count={5} years="2021 — 2026" L={L} />
      <div className="sub-grid">
        <div id="samara" className={`sub big${f("samara")}`}>
          <Img src={IMAGES.samaraScreenshot} label={L.screenshot} className="sub-shot" />
          <div style={{ flex: "1 1 220px", display: "flex", flexDirection: "column", gap: 10 }}>
            <span className="lab">{L.samLab}</span>
            <span className="serif" style={{ fontSize: 44, lineHeight: 1 }}>Samara Stories</span>
            <span style={{ fontSize: 15, lineHeight: 1.55 }}>{L.samLong}</span>
            <a href={LINKS.samaraAppStore} target="_blank" rel="noreferrer" className="sub-link">{L.appStore}</a>
          </div>
        </div>
        <div id="gnosis" className={`sub case${f("gnosis")}`}>
          <div className="case-head">
            <div style={{ display: "flex", flexDirection: "column", gap: 10, maxWidth: 560 }}>
              <span className="lab">{L.gnoLab}</span>
              <span className="serif" style={{ fontSize: 44, lineHeight: 1 }}>Gnosis App</span>
              <span style={{ fontSize: 15, lineHeight: 1.55 }}>{L.gnoText}</span>
            </div>
            <a href={LINKS.gnosis} target="_blank" rel="noreferrer" className="sub-link" style={{ marginTop: 0 }}>{L.gnoLink}</a>
          </div>
          <div className="case-hi">
            {L.gnoHi.map(([t, d], k) => (
              <div key={t}><span className="case-num">0{k + 1}</span><b>{t}</b><span>{d}</span></div>
            ))}
          </div>
          <div className="lab" style={{ marginTop: 6 }}>{L.gnoFlow}</div>
          <ol className="case-flow">
            {GNOSIS_FLOW.map((step, k) => (
              <li key={step.image} className={step.wide ? "wide" : ""}>
                <img src={step.image} alt={step[lang]} loading="lazy" />
                <span><b>{k + 1}</b> {step[lang]}</span>
              </li>
            ))}
          </ol>
        </div>
        {items.map((it, j) => (
          <div key={it.id} id={it.id} className={`sub${f(it.id)}`} style={{ animationDelay: `${0.08 + j * 0.06}s` }}>
            <span className="lab">{it.lab}</span>
            <span className="serif sub-title">{it.title}</span>
            <span style={{ fontSize: 15, lineHeight: 1.5 }}>{it.text}</span>
            {it.extra && <span className="muted" style={{ fontSize: 14 }}>{it.extra}</span>}
            {it.link && <a href={it.link[0]} target="_blank" rel="noreferrer" className="sub-link">{it.link[1]}</a>}
          </div>
        ))}
      </div>
    </>
  );
}

export function Education() {
  const { L } = useShell();
  const items = [
    { lab: "2023 — 2025 · La Défense", title: L.esilv, school: "ESILV — Léonard de Vinci", chips: L.esilvChips },
    { lab: "2019 — 2023 · Paris", title: L.sorb, school: L.sorbSchool, chips: L.sorbChips },
  ];
  return (
    <>
      <SubHead title={L.edu} count={2} years="2019 — 2025" L={L} />
      <div className="sub-grid">
        {items.map((it, j) => (
          <div key={it.title} className="sub" style={{ minHeight: 300, animationDelay: `${j * 0.08}s` }}>
            <span className="lab">{it.lab}</span>
            <span className="serif" style={{ fontSize: 36, lineHeight: 1.02 }}>{it.title}</span>
            <span style={{ fontSize: 15 }}>{it.school}</span>
            <span style={{ marginTop: "auto", display: "flex", flexWrap: "wrap", gap: 6 }}>
              {it.chips.map((c) => <span key={c} className="chip">{c}</span>)}
            </span>
          </div>
        ))}
      </div>
    </>
  );
}
