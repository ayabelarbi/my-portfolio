"use client";

import { useState } from "react";
import Link from "next/link";
import { PROJECTS, type ProjectKind } from "@/lib/content";
import { useShell } from "./Shell";

type Filter = "all" | ProjectKind;

export default function Projects() {
  const { L, lang } = useShell();
  const [filter, setFilter] = useState<Filter>("all");
  const filters: [Filter, string][] = [["all", L.pAll], ["hackathon", L.pHack], ["mvp", L.pMvp], ["side", L.pSide]];
  const kindLabel: Record<ProjectKind, string> = { hackathon: L.pHack, mvp: L.pMvp, side: L.pSide };
  const count = (f: Filter) => (f === "all" ? PROJECTS.length : PROJECTS.filter((p) => p.kind === f).length);
  const byDate = [...PROJECTS].sort((a, b) => (b.date || "").localeCompare(a.date || ""));
  const shown = byDate.filter((p) => filter === "all" || p.kind === filter);

  return (
    <>
      <div className="sub-head">
        <Link className="tb" style={{ background: "var(--soft)" }} href="/">{L.home}</Link>
        <h1 className="serif" style={{ fontSize: 32, margin: 0, fontWeight: 400 }}>{L.projects} <span className="accent">· {PROJECTS.length}</span></h1>
        <span className="muted" style={{ fontSize: 13 }}>{L.projYears}</span>
      </div>
      <div className="p-filters" role="group" aria-label={L.projects}>
        {filters.filter(([f]) => count(f) > 0).map(([f, label]) => (
          <button key={f} aria-pressed={filter === f} onClick={() => setFilter(f)}>{label}<span>{count(f)}</span></button>
        ))}
      </div>
      <div className="sub-grid" key={filter}>
        {shown.map((p, j) => {
          const text = p.text[lang];
          const where = p.where && (p.whereUrl
            ? <a href={p.whereUrl} target="_blank" rel="noreferrer" className="p-where">{p.where}</a>
            : p.where);
          return (
            <div key={p.id} className="sub p-card" style={{ animationDelay: `${j * 0.05}s` }}>
              <div className="p-top">
                <span className="lab">{kindLabel[p.kind]}</span>
                {(p.where || p.year) && (
                  <span className="muted" style={{ fontSize: 13 }}>{where}{p.where && p.year ? " · " : ""}{p.year}</span>
                )}
              </div>
              <span className="serif p-title">{p.title}</span>
              {p.award && <span className="p-award">{p.award[lang]}</span>}
              {p.tags && (
                <span style={{ display: "flex", flexWrap: "wrap", gap: 6 }}>
                  {p.tags.map((t) => <span key={t} className="chip">{t}</span>)}
                </span>
              )}
              <p className={`p-text ${text ? "" : "todo"}`} style={{ margin: "auto 0 0" }}>{text || L.projTodo}</p>
              {p.link && (
                <a className="sub-link" style={{ marginTop: 0 }} href={p.link.href} target="_blank" rel="noreferrer">
                  {p.link.kind === "code" ? L.pCode : p.link.kind === "video" ? L.pVideo : L.pSee}
                </a>
              )}
            </div>
          );
        })}
      </div>
    </>
  );
}
