"use client";

import Link from "next/link";
import { COMMUNITY } from "@/lib/content";
import { useShell } from "./Shell";

export default function Community() {
  const { L, lang } = useShell();
  return (
    <>
      <div className="sub-head">
        <Link className="tb" style={{ background: "var(--soft)" }} href="/">{L.home}</Link>
        <h1 className="serif" style={{ fontSize: 32, margin: 0, fontWeight: 400 }}>{L.comm} <span className="accent">· {COMMUNITY.length}</span></h1>
        <span className="muted" style={{ fontSize: 13 }}>{L.commYears}</span>
      </div>
      <div className="sub-grid">
        {COMMUNITY.map((c, j) => { const org = typeof c.org === "string" ? c.org : c.org[lang]; return (
          <div key={c.id} className={`sub c-card c-${c.id} ${c.big ? "big" : ""} ${c.image ? "has-img" : ""}`} style={{ animationDelay: `${j * 0.06}s` }}>
            <div className="c-body">
              <div className="p-top">
                <span className="lab">{c.role[lang]}</span>
                <span className="muted" style={{ fontSize: 13 }}>{c.years}</span>
              </div>
              <span className="serif p-title">{org}</span>
              <p className="p-text" style={{ margin: 0 }}>{c.text[lang]}</p>
              {c.impact && c.impact[lang] && (
                <div className="c-impact">
                  {c.impact[lang].split(" · ").map((item) => (
                    <span key={item} className="c-impact-item">{item}</span>
                  ))}
                </div>
              )}
              {c.link && <a className="sub-link" href={c.link.href} target="_blank" rel="noreferrer">{c.link[lang]}</a>}
            </div>
            {c.image && <img className="c-img" src={c.image} alt={org} />}
          </div>
        ); })}
      </div>
    </>
  );
}
