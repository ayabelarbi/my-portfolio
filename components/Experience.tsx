"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import { FILTERS, GNOSIS_FLOW, IMAGES, LINKS, TAG_KEYS, XP_KEYS, type Dict, type ExperienceId } from "@/lib/content";
import { useShell } from "./Shell";
import { IconArrow, Img } from "./ui";
import CaseStudy from "./CaseStudy";

const IDS: ExperienceId[] = ["samara", "gnosis", "vebetter", "dusa", "freelance"];

/** The open tab follows the URL hash (/experience#gnosis), so links from the home page open the right one. */
/** Open tab (#id) and active filter (?f=key), both kept in the URL. */
function useHub(): [ExperienceId, (id: ExperienceId) => void, string | null, (f: string | null) => void] {
  const [open, setOpen] = useState<ExperienceId>("samara");
  const [filter, setFilterState] = useState<string | null>(null);
  const write = (id: ExperienceId, f: string | null) =>
    history.replaceState(null, "", `${location.pathname}${f ? `?f=${f}` : ""}#${id}`);
  useEffect(() => {
    const read = () => {
      const f = new URLSearchParams(window.location.search).get("f");
      const key = f && FILTERS[f] ? f : null;
      setFilterState(key);
      const id = decodeURIComponent(window.location.hash.slice(1)) as ExperienceId;
      if (IDS.includes(id)) setOpen(id);
      else if (key) setOpen(IDS.find((x) => XP_KEYS[x].includes(key)) ?? "samara");
    };
    read();
    window.addEventListener("hashchange", read);
    return () => window.removeEventListener("hashchange", read);
  }, []);
  const select = (id: ExperienceId) => { setOpen(id); write(id, filter); };
  const setFilter = (f: string | null) => {
    setFilterState(f);
    const next = f && !XP_KEYS[open].includes(f) ? (IDS.find((x) => XP_KEYS[x].includes(f)) ?? open) : open;
    setOpen(next);
    write(next, f);
    document.querySelector(".xp-filters")?.scrollIntoView({ behavior: "smooth", block: "start" });
  };
  return [open, select, filter, setFilter];
}

/** Simple panel for experiences without a full case study: same frame and size as CaseStudy. */
function Detail({ title, lab, text, cat, bg, link, visual }: {
  title: string; lab: string; text: string; cat: string; bg: string; link?: [string, string]; visual: React.ReactNode;
}) {
  const role = lab.split(" · ")[0];
  return (
    <section className="case2 in-tab">
      <div className="case2-top">
        <h2 className="case2-headline">{text}</h2>
        <div className="case2-tags learned"><span className="learned-pill">{cat}</span></div>
      </div>
      <div className="case2-row solo">
        <div className="case2-demo" style={{ background: bg }}>
          <div className="case2-stage">{visual}</div>
          <div className="case2-meta">
            <div>
              <div className="case2-title">{title}</div>
              <div className="case2-cat">{role}</div>
            </div>
            {link && (link[0].startsWith("/") ? (
              <Link className="case2-cta light" href={link[0]}>
                <span className="case2-cta-icon"><IconArrow /></span>{link[1]}
              </Link>
            ) : (
              <a className="case2-cta light" href={link[0]} target="_blank" rel="noreferrer">
                <span className="case2-cta-icon"><IconArrow /></span>{link[1].replace(" ↗", "")}
              </a>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}

function Presentation({ big, line }: { big: string; line: string }) {
  return (
    <div className="case2-slide">
      <span className="serif case2-roman" style={{ fontSize: 110 }}>{big}</span>
      <span className="case2-slideline">{line}</span>
    </div>
  );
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
  const [open, select, filter, setFilter] = useHub();
  const shared = (key: string) => IDS.filter((x) => XP_KEYS[x].includes(key) || TAG_KEYS[x]?.includes(key)).length > 1;
  const matches = (id: ExperienceId) => !filter || XP_KEYS[id].includes(filter);
  // The filter bar only appears once a filter is used (home links, shared pills), not on a direct visit.
  const [showFilters, setShowFilters] = useState(false);
  useEffect(() => { if (filter) setShowFilters(true); }, [filter]);
  const count = (key: string) => IDS.filter((x) => XP_KEYS[x].includes(key)).length;
  const split = (lab: string) => { const parts = lab.split(" · "); return { role: parts[0], years: parts[parts.length - 1] }; };
  const tabs: { id: ExperienceId; title: string; lab: string }[] = [
    { id: "samara", title: "Samara Stories", lab: L.samLab },
    { id: "gnosis", title: "Gnosis App", lab: L.gnoLab },
    { id: "vebetter", title: "VeBetterDAO", lab: L.veLab },
    { id: "dusa", title: "Dusa Labs", lab: L.dusaLab },
    { id: "freelance", title: "Freelance", lab: L.freeLab },
  ];
  // Keep the active filter visible in the scrollable filter bar.
  useEffect(() => {
    const bar = document.querySelector<HTMLElement>(".xp-filters");
    const el = bar?.querySelector<HTMLElement>('[aria-pressed="true"]');
    if (bar && el) bar.scrollTo({ left: Math.max(0, el.offsetLeft - bar.offsetLeft - 4), behavior: "smooth" });
  }, [filter]);
  // Keep the open tab visible in the (scrollable, on mobile) tab bar.
  useEffect(() => {
    const el = document.getElementById(`tab-${open}`);
    const bar = el?.parentElement;
    if (el && bar && bar.scrollWidth > bar.clientWidth) bar.scrollTo({ left: el.offsetLeft - bar.offsetLeft - 4, behavior: "smooth" });
  }, [open]);

  return (
    <>
      <SubHead title={L.exp} count={5} years="2021 · 2026" L={L} />
      {showFilters && <div className="xp-filters" role="group" aria-label={L.learned}>
        <button aria-pressed={!filter} onClick={() => setFilter(null)}>{L.allXp}<span>{IDS.length}</span></button>
        {Object.keys(FILTERS).map((k) => (
          <button key={k} aria-pressed={filter === k} onClick={() => setFilter(filter === k ? null : k)}>{FILTERS[k][lang]}<span>{count(k)}</span></button>
        ))}
      </div>}
      <div className="xp-tabs" role="tablist" aria-label={L.xpTabs}>
        {[...tabs.filter((t) => matches(t.id)), ...tabs.filter((t) => !matches(t.id))].map((t) => {
          const { role, years } = split(t.lab);
          return (
            <button key={t.id} id={`tab-${t.id}`} role="tab" aria-selected={open === t.id} aria-controls="xp-panel" className={`xp-tab ${matches(t.id) ? "" : "dim"}`} onClick={() => select(t.id)}>
              {!matches(t.id) && <span className="xp-tab-more">{L.more}</span>}
              <span className="serif xp-tab-title">{t.title}</span>
              <span className="xp-tab-role">{role}</span>
              <span className="xp-tab-years">{years}</span>
            </button>
          );
        })}
      </div>

      <div id="xp-panel" role="tabpanel" aria-labelledby={`tab-${open}`} className="xp-panel" key={open}>
        {open === "samara" && (
          <CaseStudy
            learnedLabel={L.learned} onTag={setFilter} isShared={shared}
            demoLabel={lang === "fr" ? "Voir la démo" : "See the demo"} closeLabel={lang === "fr" ? "Fermer" : "Close"}
            id="samara" tagKeys={TAG_KEYS.samara}
            className="in-tab"
            title="Samara Stories"
            data={L.samCase}
            slides={{
              0: [{ video: "/work/onboarding.mp4", caption: "Onboarding", device: true }],
              1: [{ video: "/work/reading-center.mp4", caption: "Reading Center", device: true }],
              2: [{ video: "/work/training-center.mp4", caption: "Training Center", device: true }],
            }}
            link={[LINKS.samaraAppStore, L.appStore]}
            demoBg="linear-gradient(160deg, #D9C8B0 0%, #A8957C 60%, #6E604F 100%)"
          />
        )}
        {open === "gnosis" && (
          <CaseStudy
            learnedLabel={L.learned} onTag={setFilter} isShared={shared}
            demoLabel={lang === "fr" ? "Voir la démo" : "See the demo"} closeLabel={lang === "fr" ? "Fermer" : "Close"}
            id="gnosis" tagKeys={TAG_KEYS.gnosis}
            className="in-tab"
            title="Gnosis App"
            data={L.gnoCase}
            slides={{
              0: GNOSIS_FLOW.map((g) => ({ image: g.image, caption: g[lang], wide: g.wide })),
              1: [{ video: "/work/gnosis-demo.mp4", caption: "Rewards" }],
              2: [{ video: "/work/gnosis-demo2.mp4", caption: "Card conversion" }],
            }}
            link={[LINKS.gnosis, L.gnoLink]}
            demoBg="linear-gradient(160deg, #14105A 0%, #3A2BB8 45%, #FF6A2B 100%)"
          />
        )}
        {open === "vebetter" && (
          <CaseStudy
            learnedLabel={L.learned} onTag={setFilter} isShared={shared}
            demoLabel={lang === "fr" ? "Voir la démo" : "See the demo"} closeLabel={lang === "fr" ? "Fermer" : "Close"}
            id="vebetter" tagKeys={TAG_KEYS.vebetter}
            className="in-tab"
            title="VeBetterDAO"
            data={L.veCase}
            slides={{
              0: [{ video: "/work/vebetterdao-demo.mp4", caption: "App Onboarding" }],
              1: [{ video: "/work/vebetterdao-demo.mp4", caption: "Reward distribution" }],
              2: [{ video: "/work/vebetterdao-demo.mp4", caption: "Milestone-based grants" }],
              3: [{ video: "/work/vebetterdao-demo.mp4", caption: "UX & Frontend" }],
            }}
            link={[LINKS.vebetterdao, L.veLink]}
            demoBg="linear-gradient(160deg, #0B2A1C 0%, #145C3A 55%, #3FAE6A 100%)"
          />
        )}
        {open === "dusa" && (
          <CaseStudy
            learnedLabel={L.learned} onTag={setFilter} isShared={shared}
            demoLabel={lang === "fr" ? "Voir la démo" : "See the demo"} closeLabel={lang === "fr" ? "Fermer" : "Close"}
            id="dusa" tagKeys={TAG_KEYS.dusa}
            className="in-tab"
            title="Dusa Labs"
            data={L.dusaCase}
            slides={{
              0: [{ video: "/work/dusa-demo.mp4", caption: "Trading Interface" }],
              1: [{ video: "/work/dusa-demo.mp4", caption: "Points & Engagement" }],
              2: [{ video: "/work/dusa-demo.mp4", caption: "DeFiLlama" }],
            }}
            link={[LINKS.dusa, L.dusaLink]}
            demoBg="linear-gradient(160deg, #120C26 0%, #2E1F66 55%, #6B4BD8 100%)"
          />
        )}
        {open === "freelance" && (
          <Detail title="Freelance" lab={L.freeLab} text={L.freeText} cat={L.freeCat}
            bg="linear-gradient(160deg, #1A1512 0%, #4A1E33 55%, #B23A64 100%)" link={["/projects", L.freeMore]}
            visual={<Presentation big="10+" line={L.freePres} />} />
        )}
      </div>
    </>
  );
}

export function Education() {
  const { L } = useShell();
  const items = [
    { lab: "2023 · 2025 · La Défense", title: L.esilv, school: "ESILV, Léonard de Vinci", chips: L.esilvChips, url: LINKS.esilvFintech },
    { lab: "2019 · 2023 · Paris", title: L.sorb, school: L.sorbSchool, chips: L.sorbChips, url: LINKS.sorbonne },
  ];
  return (
    <>
      <SubHead title={L.edu} count={2} years="2019 · 2025" L={L} />
      <div className="sub-grid">
        {items.map((it, j) => (
          <div key={it.title} className="sub" style={{ minHeight: 300, animationDelay: `${j * 0.08}s` }}>
            <span className="lab">{it.lab}</span>
            <span className="serif" style={{ fontSize: 36, lineHeight: 1.02 }}>{it.title}</span>
            {it.url
              ? <a className="p-where" style={{ fontSize: 15, alignSelf: "flex-start" }} href={it.url} target="_blank" rel="noreferrer">{it.school} ↗</a>
              : <span style={{ fontSize: 15 }}>{it.school}</span>}
            <span style={{ marginTop: "auto", display: "flex", flexWrap: "wrap", gap: 6 }}>
              {it.chips.map((c) => <span key={c} className="chip">{c}</span>)}
            </span>
          </div>
        ))}
      </div>
    </>
  );
}
