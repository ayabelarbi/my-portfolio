"use client";

import { useEffect, useMemo, useRef, useState, type CSSProperties, type DragEvent } from "react";
import { ThinkingOrb } from "thinking-orbs";
import { IMAGES, LINKS, SLIDES, T, TECH_DOCK, THEMES, type Dict, type Lang, type ThemeKey } from "@/lib/content";

type TileId = "hello" | "folders" | "shipped" | "status" | "work" | "socials" | "clock" | "skills" | "community" | "stickers";
type View = "home" | "exp" | "edu";
type SkillTab = "product" | "tech" | "ai";

/** Default order of the bento. Reloading the page brings it back. */
const BASE: TileId[] = ["hello", "folders", "shipped", "status", "work", "socials", "clock", "skills", "community", "stickers"];

/** w/h = desktop span (4 columns), mw/mh = mobile span (2 columns), back = card can flip. */
const SPANS: Record<TileId, { w: number; h: number; mw: number; mh: number; back: boolean }> = {
  hello: { w: 2, h: 2, mw: 2, mh: 2, back: true },
  folders: { w: 1, h: 2, mw: 2, mh: 1, back: false },
  shipped: { w: 1, h: 1, mw: 1, mh: 1, back: true },
  status: { w: 1, h: 1, mw: 1, mh: 1, back: false },
  work: { w: 2, h: 2, mw: 2, mh: 2, back: false },
  socials: { w: 1, h: 1, mw: 1, mh: 1, back: false },
  clock: { w: 1, h: 1, mw: 1, mh: 1, back: false },
  skills: { w: 2, h: 1, mw: 2, mh: 2, back: true },
  community: { w: 2, h: 1, mw: 2, mh: 2, back: true },
  stickers: { w: 2, h: 1, mw: 2, mh: 1, back: false },
};

const TEASE: TileId[] = ["hello", "skills"];

function useParisTime(lang: Lang) {
  const [time, setTime] = useState("");
  useEffect(() => {
    const fmt = () =>
      new Date()
        .toLocaleTimeString(lang === "fr" ? "fr-FR" : "en-US", { timeZone: "Europe/Paris", hour: "numeric", minute: "2-digit" })
        .replace(" ", "")
        .toLowerCase();
    setTime(fmt());
    const id = setInterval(() => setTime(fmt()), 15000);
    return () => clearInterval(id);
  }, [lang]);
  return time;
}

export default function Portfolio() {
  const [theme, setTheme] = useState<ThemeKey>("ivoire");
  const [lang, setLang] = useState<Lang>("en");
  const [langOpen, setLangOpen] = useState(false);
  const [edit, setEdit] = useState(false);
  const [order, setOrder] = useState<TileId[]>(BASE);
  const [flipped, setFlipped] = useState<Partial<Record<TileId, boolean>>>({});
  const [over, setOver] = useState<TileId | null>(null);
  const [view, setView] = useState<View>("home");
  const [slide, setSlide] = useState(0);
  const [skillTab, setSkillTab] = useState<SkillTab>("product");
  const drag = useRef<TileId | null>(null);
  const time = useParisTime(lang);
  const L: Dict = T[lang];

  // Restore theme & language (the layout itself is never saved: reload = default layout).
  useEffect(() => {
    try {
      const t = localStorage.getItem("theme") as ThemeKey | null;
      if (t && t in THEMES) setTheme(t);
      const l = localStorage.getItem("lang") as Lang | null;
      if (l === "en" || l === "fr") setLang(l);
      else if (navigator.language.toLowerCase().startsWith("fr")) setLang("fr");
    } catch {}
  }, []);
  useEffect(() => {
    document.documentElement.lang = lang;
    try { localStorage.setItem("lang", lang); } catch {}
  }, [lang]);
  useEffect(() => {
    try { localStorage.setItem("theme", theme); } catch {}
  }, [theme]);

  // Carousel auto-advance (paused for reduced motion).
  useEffect(() => {
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    const id = setInterval(() => setSlide((s) => (s + 1) % SLIDES.length), 3800);
    return () => clearInterval(id);
  }, []);

  // Close the language menu on outside click / Escape.
  useEffect(() => {
    if (!langOpen) return;
    const close = (e: Event) => {
      if (e instanceof KeyboardEvent && e.key !== "Escape") return;
      if (e instanceof MouseEvent && (e.target as HTMLElement).closest(".menu-wrap")) return;
      setLangOpen(false);
    };
    document.addEventListener("mousedown", close);
    document.addEventListener("keydown", close);
    return () => { document.removeEventListener("mousedown", close); document.removeEventListener("keydown", close); };
  }, [langOpen]);

  const flip = (id: TileId) => { if (!edit) setFlipped((f) => ({ ...f, [id]: !f[id] })); };

  const onDrop = (e: DragEvent, id: TileId) => {
    e.preventDefault();
    const from = drag.current;
    setOver(null);
    if (!from || from === id) return;
    setOrder((o) => {
      const n = [...o];
      const a = n.indexOf(from), b = n.indexOf(id);
      [n[a], n[b]] = [id, from];
      return n;
    });
  };

  const dark = THEMES[theme].dark;

  return (
    <div className="page" data-theme={theme}>
      <div className="wrap">
        <header className="bar">
          <span className="serif brand">Aya Belarbi<span className="accent">.</span></span>
          <div className="tools">
            {edit && <span className="hint muted" style={{ fontSize: 13 }}>{L.hint}</span>}
            <button className={`tb rearrange ${edit ? "on" : ""}`} aria-pressed={edit} onClick={() => { setEdit(!edit); setOver(null); }}>
              <IconGrid />{edit ? L.done : L.rearr}
            </button>
            <div className="menu-wrap">
              <button className="tb icon" aria-haspopup="menu" aria-expanded={langOpen} aria-label={L.langLabel} onClick={() => setLangOpen(!langOpen)}>
                <IconGlobe />
              </button>
              {langOpen && (
                <div className="menu" role="menu">
                  {([["en", "English"], ["fr", "Français"]] as [Lang, string][]).map(([g, n]) => (
                    <button key={g} role="menuitemradio" aria-checked={g === lang} onClick={() => { setLang(g); setLangOpen(false); }}>
                      {n}<span>{g === lang ? "✓" : ""}</span>
                    </button>
                  ))}
                </div>
              )}
            </div>
            <div className="swatches" role="radiogroup" aria-label={L.themeLabel}>
              {(Object.keys(THEMES) as ThemeKey[]).map((k) => (
                <button key={k} className="sw" role="radio" aria-checked={k === theme} aria-label={THEMES[k].name} style={{ background: THEMES[k].dot }} onClick={() => setTheme(k)} />
              ))}
            </div>
            <a className="tb ink" href={LINKS.cv[lang]} target="_blank" rel="noreferrer">CV ↓</a>
          </div>
        </header>

        <main className="panel">
          {view === "home" && (
            <div className="grid">
              {order.map((id, i) => {
                const s = SPANS[id];
                const style = { "--w": s.w, "--h": s.h, "--mw": s.mw, "--mh": s.mh, animationDelay: `${i * 0.05}s` } as CSSProperties;
                const cls = ["cell", s.back && "fl", TEASE.includes(id) && "tease", over === id && "over"].filter(Boolean).join(" ");
                return (
                  <div
                    key={id}
                    className={cls}
                    style={style}
                    draggable={edit}
                    onDragStart={(e) => { drag.current = id; e.dataTransfer.effectAllowed = "move"; e.dataTransfer.setData("text/plain", id); }}
                    onDragOver={(e) => { if (!edit) return; e.preventDefault(); if (over !== id) setOver(id); }}
                    onDrop={(e) => onDrop(e, id)}
                    onDragEnd={() => { drag.current = null; setOver(null); }}
                  >
                    <div className={`wg ${edit ? "wiggle" : ""}`}>
                      <div className={`flip ${flipped[id] ? "flipped" : ""}`}>
                        <Front id={id} L={L} lang={lang} time={time} dark={dark} slide={slide} setSlide={setSlide}
                          skillTab={skillTab} setSkillTab={setSkillTab} onFlip={() => flip(id)} openExp={() => setView("exp")} openEdu={() => setView("edu")} />
                        {s.back && <Back id={id} L={L} onFlip={() => flip(id)} />}
                      </div>
                    </div>
                  </div>
                );
              })}
            </div>
          )}
          {view === "exp" && <Experience L={L} onHome={() => setView("home")} />}
          {view === "edu" && <Education L={L} onHome={() => setView("home")} />}
        </main>
      </div>
    </div>
  );
}

/* ------------------------------------------------------------------ */

type FrontProps = {
  id: TileId; L: Dict; lang: Lang; time: string; dark: boolean; slide: number; setSlide: (n: number) => void;
  skillTab: SkillTab; setSkillTab: (t: SkillTab) => void; onFlip: () => void; openExp: () => void; openEdu: () => void;
};

function FlipLayer({ L, onFlip, hint = true }: { L: Dict; onFlip: () => void; hint?: boolean }) {
  return (
    <>
      <button className="flipzone" aria-label={L.flip} onClick={onFlip} />
      {hint && <span className="fhint">{L.flipHint}</span>}
      <span className="fold" aria-hidden="true" />
    </>
  );
}

function Img({ src, label, className, style }: { src?: string; label: string; className: string; style?: CSSProperties }) {
  return (
    <div className={`ph ${className}`} style={style}>
      {src ? <img src={src} alt="" className="cover" /> : label}
    </div>
  );
}

function Front(p: FrontProps) {
  const { id, L } = p;
  const flipLayer = SPANS[id].back ? <FlipLayer L={L} onFlip={p.onFlip} /> : null;

  switch (id) {
    case "hello":
      return (
        <div className="face">
          {flipLayer}
          <Img src={IMAGES.avatar} label="[Memoji]" className="avatar" />
          <h1 className="serif hello-title">{L.helloA}<br />{L.helloB} <i className="accent">{L.helloC}</i></h1>
          <div className="muted" style={{ fontSize: 15 }}>{L.role}</div>
        </div>
      );
    case "folders":
      return (
        <div className="face">
          <div className="folders">
            <button className="fbtn" onClick={p.openExp}><Folder /><span>{L.exp} <span className="accent">· 5</span></span></button>
            <button className="fbtn" onClick={p.openEdu}><Folder /><span>{L.edu} <span className="accent">· 2</span></span></button>
          </div>
        </div>
      );
    case "shipped":
      return (
        <div className="face">
          {flipLayer}
          <div className="lab">{L.shipped}</div>
          <div className="serif shipped-title accent">Samara Stories</div>
          <div className="muted" style={{ fontSize: 14 }}>iOS · App Store ↗</div>
        </div>
      );
    case "status":
      return (
        <div className="face">
          <div className="status-row">
            <ThinkingOrb state="working" size={20} theme={p.dark ? "dark" : "light"} />
            {L.status}
          </div>
          <div className="muted" style={{ fontSize: 13 }}>{L.statusSub}</div>
          <Img src={IMAGES.avatarLaptop} label="[Memoji]" className="status-memoji" />
        </div>
      );
    case "work":
      return (
        <div className="face flush" style={{ background: "#1A1512", color: "#fff" }}>
          {SLIDES.map((s, j) => (
            <div key={s.label} className="slide" style={{ background: s.bg, opacity: j === p.slide ? 1 : 0, transform: `scale(${j === p.slide ? 1 : 1.08})` }} aria-hidden={j !== p.slide}>
              {s.image ? <img src={s.image} alt={s.label} className="cover" /> : <div className="ph">[{s.label}]</div>}
            </div>
          ))}
          <div className="work-meta">
            <div>
              <div className="serif work-title">{L.workA} <i>{L.workB}</i></div>
              <div className="work-cap">{SLIDES[p.slide].caption}</div>
            </div>
            <div className="dots">
              {SLIDES.map((s, j) => (
                <button key={s.label} aria-label={s.label} aria-current={j === p.slide} onClick={() => p.setSlide(j)} />
              ))}
            </div>
          </div>
        </div>
      );
    case "socials":
      return (
        <div className="face">
          <div className="lab">{L.sayHello}</div>
          <div className="soc-row">
            {LINKS.linkedin !== "" && <a className="soc" href={LINKS.linkedin} target="_blank" rel="noreferrer" aria-label="LinkedIn"><IconLinkedIn /></a>}
            {LINKS.github !== "" && <a className="soc" href={LINKS.github} target="_blank" rel="noreferrer" aria-label="GitHub"><IconGitHub /></a>}
            {LINKS.email !== "" && <a className="soc" href={`mailto:${LINKS.email}`} aria-label="Email"><IconMail /></a>}
            {LINKS.linkedin === "" && LINKS.github === "" && LINKS.email === "" && (
              <>
                <span className="soc" aria-label="LinkedIn"><IconLinkedIn /></span>
                <span className="soc" aria-label="GitHub"><IconGitHub /></span>
                <span className="soc" aria-label="Email"><IconMail /></span>
              </>
            )}
          </div>
        </div>
      );
    case "clock":
      return (
        <div className="face strong">
          <div className="lab">{L.clock}</div>
          <div className="clock-time" suppressHydrationWarning>{p.time || "—"}</div>
          <div style={{ fontSize: 13, opacity: 0.8 }}>{L.clockSub}</div>
        </div>
      );
    case "skills": {
      const tabs: [SkillTab, string][] = [["product", L.tProduct], ["tech", L.tTech], ["ai", L.tAi]];
      const dock = p.skillTab === "ai" ? L.ai : TECH_DOCK;
      return (
        <div className="face">
          {flipLayer}
          <div className="sk-head">
            <div className="lab">{L.skills}</div>
            <div className="tabs" role="tablist" aria-label={L.skills}>
              {tabs.map(([t, label]) => (
                <button key={t} role="tab" aria-selected={p.skillTab === t} onClick={() => p.setSkillTab(t)}>{label}</button>
              ))}
            </div>
          </div>
          {p.skillTab === "product" ? (
            <div className="chips" key={`chips-${p.lang}`}>
              {L.prod.map((n, j) => <span key={n} className="chip" style={{ animationDelay: `${j * 0.04}s` }}>{n}</span>)}
            </div>
          ) : (
            <div className="dock" key={p.skillTab}>
              {dock.map(([mono, name], j) => (
                <div key={name} className="dock-item" style={{ animationDelay: `${j * 0.05}s` }}>
                  <span className={`dock-icon ${mono === "EL" ? "hot" : ""}`}>{mono}</span>
                  <span className="dock-label">{name}</span>
                </div>
              ))}
            </div>
          )}
        </div>
      );
    }
    case "community":
      return (
        <div className="face flush">
          {flipLayer}
          <Img src={IMAGES.communityPhoto} label={L.commPhoto} className="comm-photo" />
          <div className="comm-shade" />
          <div className="comm-text">
            <div style={{ display: "flex", flexWrap: "wrap", gap: 6 }}>
              <span className="pill">{L.comm}</span>
              <span className="pill accent-bg">{L.commBadge}</span>
            </div>
            <div className="serif comm-title">{L.commTitle}</div>
            <div style={{ fontSize: 13, opacity: 0.85 }}>{L.commSub}</div>
          </div>
        </div>
      );
    case "stickers":
      return (
        <div className="face">
          <div className="stickers">
            <span className="stk" style={{ left: "4%", top: "6%", transform: "rotate(-6deg)" }}>FULL·STACK</span>
            <span className="stk" style={{ right: "6%", top: "4%", transform: "rotate(5deg)", background: "var(--ink)", color: "var(--page)" }}>MVP → PROD</span>
            <div className="serif stk-word">aya <i className="accent">builds</i></div>
            <span className="stk" style={{ left: "2%", bottom: "8%", transform: "rotate(4deg)" }}>SVELTE</span>
            <span className="stk" style={{ left: "30%", bottom: 0, transform: "rotate(-3deg)" }}>NEXT.JS</span>
            <span className="stk" style={{ right: "22%", bottom: "4%", transform: "rotate(-8deg)", background: "var(--accent)", color: "var(--on-accent)" }}>AI</span>
            <span className="stk" style={{ right: "2%", bottom: "30%", transform: "rotate(9deg)" }}>iOS</span>
          </div>
        </div>
      );
  }
}

function Back({ id, L, onFlip }: { id: TileId; L: Dict; onFlip: () => void }) {
  return (
    <div className="face back">
      <FlipLayer L={L} onFlip={onFlip} hint={false} />
      {id === "hello" && (
        <>
          <div className="lab">{L.about}</div>
          <div className="about-text">{L.aboutText}</div>
          <div style={{ fontSize: 14, opacity: 0.7 }}>{L.aboutPh}</div>
          <dl className="facts">
            {L.facts.map(([k, v]) => (
              <div key={k}><dt>{k}</dt><dd>{v}</dd></div>
            ))}
          </dl>
        </>
      )}
      {id === "shipped" && (
        <>
          <div className="lab">Samara Stories</div>
          <div style={{ marginTop: "auto", fontSize: 14, lineHeight: 1.4 }}>{L.samaraBack}</div>
          {LINKS.samaraAppStore !== "" && <a href={LINKS.samaraAppStore} target="_blank" rel="noreferrer" style={{ fontSize: 14, fontWeight: 600, textDecoration: "none" }}>App Store ↗</a>}
        </>
      )}
      {id === "skills" && (
        <div className="skills-back" style={{ paddingRight: 36 }}>
          <div><b>{L.skP}</b> — {L.skPText}</div>
          <div><b>{L.skT}</b> — {L.skTText}</div>
        </div>
      )}
      {id === "community" && (
        <>
          <div className="lab">{L.vol}</div>
          <div className="vol-grid">
            <span>{L.v1} <span style={{ opacity: 0.7 }}>· 2022–24</span></span>
            <span>{L.v2} <span style={{ opacity: 0.7 }}>· 2024</span></span>
            <span>{L.v3} <span style={{ opacity: 0.7 }}>· 2022</span></span>
            <span>{L.v4} <span style={{ opacity: 0.7 }}>· {L.year}</span></span>
          </div>
          <a href={LINKS.kryptospherePost} target="_blank" rel="noreferrer" style={{ fontSize: 13, fontWeight: 600, textDecoration: "none" }}>{L.post}</a>
        </>
      )}
    </div>
  );
}

/* ------------------------------------------------------------------ */

function SubHead({ title, count, years, L, onHome }: { title: string; count: number; years: string; L: Dict; onHome: () => void }) {
  return (
    <div className="sub-head">
      <button className="tb" style={{ background: "var(--soft)" }} onClick={onHome}>{L.home}</button>
      <span className="serif" style={{ fontSize: 32 }}>{title} <span className="accent">· {count}</span></span>
      <span className="muted" style={{ fontSize: 13 }}>{years}</span>
    </div>
  );
}

function Experience({ L, onHome }: { L: Dict; onHome: () => void }) {
  const items = useMemo(() => [
    { lab: L.gnoLab, title: "Gnosis App", text: L.gnoText, extra: L.gnoLast },
    { lab: L.veLab, title: "VeBetterDAO", text: L.veText },
    { lab: L.dusaLab, title: "Dusa Labs", text: L.dusaText },
    { lab: L.freeLab, title: L.freeTitle, text: L.freeText },
  ], [L]);
  return (
    <>
      <SubHead title={L.exp} count={5} years="2021 — 2026" L={L} onHome={onHome} />
      <div className="sub-grid">
        <div className="sub big">
          <Img src={IMAGES.samaraScreenshot} label={L.screenshot} className="sub-shot" />
          <div style={{ flex: "1 1 220px", display: "flex", flexDirection: "column", gap: 10 }}>
            <span className="lab">{L.samLab}</span>
            <span className="serif" style={{ fontSize: 44, lineHeight: 1 }}>Samara Stories</span>
            <span style={{ fontSize: 15, lineHeight: 1.55 }}>{L.samLong}</span>
            {LINKS.samaraAppStore !== "" && <a href={LINKS.samaraAppStore} target="_blank" rel="noreferrer" style={{ marginTop: "auto", fontSize: 14, fontWeight: 600, textDecoration: "none" }}>App Store ↗</a>}
          </div>
        </div>
        {items.map((it, j) => (
          <div key={it.title} className="sub" style={{ animationDelay: `${0.08 + j * 0.06}s` }}>
            <span className="lab">{it.lab}</span>
            <span className="serif sub-title">{it.title}</span>
            <span style={{ fontSize: 15, lineHeight: 1.5 }}>{it.text}</span>
            {it.extra && <span className="muted" style={{ fontSize: 14 }}>{it.extra}</span>}
          </div>
        ))}
      </div>
    </>
  );
}

function Education({ L, onHome }: { L: Dict; onHome: () => void }) {
  const items = [
    { lab: "2023 — 2025 · La Défense", title: L.esilv, school: "ESILV — Léonard de Vinci", chips: L.esilvChips },
    { lab: "2019 — 2023 · Paris", title: L.sorb, school: L.sorbSchool, chips: L.sorbChips },
  ];
  return (
    <>
      <SubHead title={L.edu} count={2} years="2019 — 2025" L={L} onHome={onHome} />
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

/* ---------------- Icons ---------------- */
const svg = { width: 20, height: 20, viewBox: "0 0 24 24", fill: "none", stroke: "currentColor", strokeWidth: 2, strokeLinecap: "round" as const, strokeLinejoin: "round" as const, "aria-hidden": true };
function IconGrid() { return <svg {...svg} width={16} height={16}><rect x="3" y="3" width="7" height="7" rx="1.5" /><rect x="14" y="3" width="7" height="7" rx="1.5" /><rect x="3" y="14" width="7" height="7" rx="1.5" /><rect x="14" y="14" width="7" height="7" rx="1.5" /></svg>; }
function IconGlobe() { return <svg {...svg} width={19} height={19}><circle cx="12" cy="12" r="9" /><path d="M3 12h18M12 3c2.5 2.5 3.8 5.5 3.8 9s-1.3 6.5-3.8 9c-2.5-2.5-3.8-5.5-3.8-9S9.5 5.5 12 3z" /></svg>; }
function IconLinkedIn() { return <svg {...svg}><rect x="3" y="3" width="18" height="18" rx="3" /><path d="M8 11v6M8 7.5v.01M12 17v-6M12 13.5c0-1.5 1-2.5 2.5-2.5S17 12 17 13.5V17" /></svg>; }
function IconGitHub() { return <svg {...svg}><path d="M9 19c-4 1.5-4-2-6-2.5M15 21v-3.5a3 3 0 0 0-.9-2.4c3-.3 6-1.5 6-6.6a5 5 0 0 0-1.4-3.6 4.7 4.7 0 0 0-.1-3.6s-1.1-.3-3.6 1.4a12 12 0 0 0-6.4 0C6.1 1 5 1.3 5 1.3a4.7 4.7 0 0 0-.1 3.6A5 5 0 0 0 3.5 8.5c0 5 3 6.3 6 6.6a3 3 0 0 0-.9 2.4V21" /></svg>; }
function IconMail() { return <svg {...svg}><rect x="3" y="5" width="18" height="14" rx="2" /><path d="m3 7 9 6 9-6" /></svg>; }
function Folder() { return <span className="folder" aria-hidden="true"><span className="tab" /><span className="body" /></span>; }
