"use client";

import { Fragment, useEffect, useRef, useState, type CSSProperties, type DragEvent } from "react";
import Link from "next/link";
import { FILTERS, IMAGES, LINKS, SLIDES, THEMES, type Dict } from "@/lib/content";
import { useShell } from "./Shell";
import Avatar from "./Avatar";
import { Folder, IconArrow, IconGitHub, IconLinkedIn, IconMail, IconCalendar, Img } from "./ui";

type TileId = "hello" | "folders" | "contact" | "bring" | "work" | "projects" | "clock" | "skills" | "community";
type SkillTab = "product" | "tech" | "ai";

/** Default order of the bento. Reloading the page brings it back. */
const BASE: TileId[] = ["hello", "folders", "contact", "work", "bring", "projects", "clock", "skills", "community"];

/** w/h = desktop span (4 columns), mw/mh = mobile span (2 columns), back = card can flip. */
const SPANS: Record<TileId, { w: number; h: number; mw: number; mh: number; back: boolean }> = {
  hello: { w: 2, h: 2, mw: 2, mh: 2, back: true },
  folders: { w: 1, h: 2, mw: 2, mh: 1, back: false },
  contact: { w: 1, h: 2, mw: 2, mh: 1, back: false },
  bring: { w: 2, h: 1, mw: 2, mh: 2, back: false },
  work: { w: 2, h: 2, mw: 2, mh: 2, back: false },
  projects: { w: 1, h: 1, mw: 1, mh: 1, back: false },
  clock: { w: 1, h: 1, mw: 1, mh: 1, back: false },
  skills: { w: 2, h: 1, mw: 2, mh: 2, back: true },
  community: { w: 2, h: 1, mw: 2, mh: 2, back: false },
};
const TEASE: TileId[] = ["hello", "skills"];

function useParisTime(lang: string) {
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

export default function Bento() {
  const { L, lang, theme, edit } = useShell();
  const [order, setOrder] = useState<TileId[]>(BASE);
  const [flipped, setFlipped] = useState<Partial<Record<TileId, boolean>>>({});
  const [over, setOver] = useState<TileId | null>(null);
  const [sel, setSel] = useState<TileId | null>(null);
  const [slide, setSlide] = useState(0);
  const [skillTab, setSkillTab] = useState<SkillTab>("product");
  const drag = useRef<TileId | null>(null);
  const time = useParisTime(lang);

  // Auto-advance; the timer restarts after every change, so a swipe or a dot tap gets a full 3.8s.
  useEffect(() => {
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    const id = setTimeout(() => setSlide((s) => (s + 1) % SLIDES.length), 3800);
    return () => clearTimeout(id);
  }, [slide]);

  useEffect(() => { if (!edit) setSel(null); }, [edit]);

  const flip = (id: TileId) => { if (!edit) setFlipped((f) => ({ ...f, [id]: !f[id] })); };
  const swap = (a: TileId, b: TileId) => setOrder((o) => {
    const n = [...o];
    const i = n.indexOf(a), j = n.indexOf(b);
    [n[i], n[j]] = [b, a];
    return n;
  });
  // Rearrange mode: tap a card, then another one to swap them.
  const pick = (id: TileId) => {
    if (!sel) setSel(id);
    else if (sel === id) setSel(null);
    else { swap(sel, id); setSel(null); }
  };
  const onTap = (e: React.MouseEvent, id: TileId) => {
    if (!edit) return;
    e.preventDefault();
    e.stopPropagation();
    if (touched.current) { touched.current = false; return; } // already handled by the touch
    pick(id);
  };
  // On phones the tap is handled on touchend (iOS Safari can swallow clicks on draggable cards).
  const touched = useRef(false);
  const touchStart = useRef({ x: 0, y: 0 });
  const onTouchEnd = (e: React.TouchEvent, id: TileId) => {
    if (!edit) return;
    const t = e.changedTouches[0];
    if (Math.hypot(t.clientX - touchStart.current.x, t.clientY - touchStart.current.y) > 10) return; // a scroll
    e.preventDefault();
    touched.current = true;
    pick(id);
  };
  const [fine, setFine] = useState(true);
  useEffect(() => { setFine(window.matchMedia("(pointer: fine)").matches); }, []);
  const onDrop = (e: DragEvent, id: TileId) => {
    e.preventDefault();
    const from = drag.current;
    setOver(null);
    if (!from || from === id) return;
    swap(from, id);
    setSel(null);
  };

  const ctx: FaceCtx = { L, lang, time, slide, setSlide, skillTab, setSkillTab, dark: THEMES[theme].dark };

  return (
    <div className={`grid ${edit ? "editing" : ""}`}>
      {order.map((id, i) => {
        const s = SPANS[id];
        const style = { "--w": s.w, "--h": s.h, "--mw": s.mw, "--mh": s.mh, animationDelay: `${i * 0.05}s` } as CSSProperties;
        const cls = ["cell", s.back && "fl", TEASE.includes(id) && "tease", over === id && "over", sel === id && "sel"].filter(Boolean).join(" ");
        return (
          <div
            key={id}
            className={cls}
            style={style}
            draggable={edit && fine}
            onTouchStart={(e) => { touchStart.current = { x: e.touches[0].clientX, y: e.touches[0].clientY }; }}
            onTouchEnd={(e) => onTouchEnd(e, id)}
            onDragStart={(e) => { drag.current = id; e.dataTransfer.effectAllowed = "move"; e.dataTransfer.setData("text/plain", id); }}
            onDragOver={(e) => { if (!edit) return; e.preventDefault(); if (over !== id) setOver(id); }}
            onDrop={(e) => onDrop(e, id)}
            onDragEnd={() => { drag.current = null; setOver(null); }}
            onClickCapture={(e) => onTap(e, id)}
          >
            <div className={`wg ${edit ? "wiggle" : ""}`}>
              <div className={`flip ${flipped[id] ? "flipped" : ""}`}>
                <Front id={id} c={ctx} onFlip={() => flip(id)} />
                {s.back && <Back id={id} L={L} onFlip={() => flip(id)} />}
              </div>
            </div>
          </div>
        );
      })}
    </div>
  );
}

/* ------------------------------------------------------------------ */

type FaceCtx = {
  L: Dict; lang: "en" | "fr"; time: string; slide: number; setSlide: (n: number) => void;
  skillTab: SkillTab; setSkillTab: (t: SkillTab) => void; dark: boolean;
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

/** "What I bring" as a cloud of tilted pills (option B). */
function BringCloud({ lang }: { lang: "en" | "fr" }) {
  const rows: [string, string][] = [
    ...(["product", "integration", "pixel", "backend", "fast"] as const).map((k) => [FILTERS[k][lang], `/experience?f=${k}`] as [string, string]),
    [lang === "fr" ? "Enseigner le code" : "Teaching code", "/community"],
  ];
  const tilt = [-3, 4, -2, 3, -4, 2];
  return (
    <div className="face bring-face">
      <span className="lab">{lang === "fr" ? "Ce que j'apporte" : "What I bring"}</span>
      <div className="bring-cloud">
        {rows.map(([label, href], k) => (
          <Link key={href} href={href} className={`bring-pill p${k}`} style={{ transform: `rotate(${tilt[k]}deg)` }}>
            {label} <span aria-hidden="true">↗</span>
          </Link>
        ))}
      </div>
    </div>
  );
}

/** Shared swipe state for the Selected work carousel. */
const swipe = { x: 0, y: 0, moved: false };

function Front({ id, c, onFlip }: { id: TileId; c: FaceCtx; onFlip: () => void }) {
  const { L, lang } = c;
  const flipLayer = SPANS[id].back ? <FlipLayer L={L} onFlip={onFlip} /> : null;

  switch (id) {
    case "hello":
      return (
        <div className="face">
          {flipLayer}
          <div className="lab">{L.role} · Paris</div>
          <h1 className="serif hello-title">{L.helloA}<br />{L.helloB} <i className="accent">{L.helloC}</i></h1>
        </div>
      );
    case "folders":
      return (
        <div className="face">
          <div className="folders">
            <Link className="fbtn" href="/experience"><Folder /><span>{L.exp} <span className="accent">· 5</span></span></Link>
            <Link className="fbtn" href="/education"><Folder /><span>{L.edu} <span className="accent">· 2</span></span></Link>
          </div>
        </div>
      );
    case "projects":
      return (
        <div className="face proj-face">
          <Link className="tilelink" href="/projects" aria-label={`${L.projTile}: ${L.projTileSub}`} />
          <span className="go-dot" aria-hidden="true"><IconArrow /></span>
          <div className="lab">{L.projTile}</div>
          <div className="serif proj-title accent">{L.projTileTitle}</div>
          <div className="muted" style={{ fontSize: 14 }}>{L.projTileSub}</div>
        </div>
      );
    case "bring":
      return <BringCloud lang={lang} />;
    case "contact":
      return (
        <div className="face contact-face">
          <div className="contact-top">
            <a className="serif contact-title contact-cal" href={LINKS.cal} target="_blank" rel="noreferrer">{L.sayHello}</a>
            <a className="cal-btn" href={LINKS.cal} target="_blank" rel="noreferrer"><IconCalendar />{L.bookCall}</a>
            <div className="soc-row">
              <a className="soc" href={LINKS.linkedin} target="_blank" rel="noreferrer" aria-label="LinkedIn"><IconLinkedIn /></a>
              <a className="soc" href={LINKS.github} target="_blank" rel="noreferrer" aria-label="GitHub"><IconGitHub /></a>
              <a className="soc" href={`mailto:${LINKS.email}`} aria-label={`Email ${LINKS.email}`}><IconMail /></a>
            </div>
            <a className="contact-mail" href={`mailto:${LINKS.email}`}>{LINKS.email}</a>
          </div>
          <Avatar className="contact-avatar" />
        </div>
      );
    case "work": {
      const cur = SLIDES[c.slide];
      return (
        <div
          className="face flush work-face"
          style={{ background: "#1A1512", color: "#fff" }}
          // Swipe left/right to change project (mobile); a swipe never opens the link.
          onTouchStart={(e) => { swipe.x = e.touches[0].clientX; swipe.y = e.touches[0].clientY; swipe.moved = false; }}
          onTouchEnd={(e) => {
            const dx = e.changedTouches[0].clientX - swipe.x;
            const dy = e.changedTouches[0].clientY - swipe.y;
            if (Math.abs(dx) > 40 && Math.abs(dx) > Math.abs(dy)) {
              swipe.moved = true;
              c.setSlide((c.slide + (dx < 0 ? 1 : SLIDES.length - 1)) % SLIDES.length);
            }
          }}
          onClickCapture={(e) => { if (swipe.moved) { e.preventDefault(); e.stopPropagation(); swipe.moved = false; } }}
        >
          {SLIDES.map((s, j) => (
            <div key={s.id} className="slide" style={{ background: s.bg, opacity: j === c.slide ? 1 : 0, transform: `scale(${j === c.slide ? 1 : 1.08})` }} aria-hidden={j !== c.slide}>
              {s.image ? <img src={s.image} alt={s.label} className={s.icon ? "icon-shot" : s.phone ? "phone-shot" : "cover"} /> : <div className="ph">[{s.label}]</div>}
            </div>
          ))}
          <div className="work-shade" aria-hidden="true" />
          <Link className="tilelink" href={`/experience#${cur.id}`} aria-label={`${L.workCta}: ${cur.label}`} />
          <span className="work-go" aria-hidden="true"><IconArrow /></span>
          <div className="work-meta">
            <div>
              <div className="serif work-title">{L.workA} <i>{L.workB}</i></div>
              <div className="work-cap">{cur.caption} · {L.workCta} →</div>
            </div>
            <div className="dots">
              {SLIDES.map((s, j) => (
                <button key={s.id} aria-label={s.label} aria-current={j === c.slide} onClick={() => c.setSlide(j)} />
              ))}
            </div>
          </div>
        </div>
      );
    }
    case "clock":
      return (
        <div className="face strong">
          <div className="lab">{L.clock}</div>
          <div className="clock-time" suppressHydrationWarning>{c.time || "·"}</div>
          <div style={{ fontSize: 13, opacity: 0.8 }}>{L.clockSub}</div>
        </div>
      );
    case "skills": {
      const tabs: [SkillTab, string][] = [["product", L.tProduct], ["tech", L.tTech], ["ai", L.tAi]];
      const chips = c.skillTab === "product" ? L.prod : L.tech;
      return (
        <div className="face">
          {flipLayer}
          <div className="sk-head">
            <div className="lab">{L.skills}</div>
            <div className="tabs" role="tablist" aria-label={L.skills}>
              {tabs.map(([t, label]) => (
                <button key={t} role="tab" aria-selected={c.skillTab === t} onClick={() => c.setSkillTab(t)}>{label}</button>
              ))}
            </div>
          </div>
          {c.skillTab === "ai" ? (
            <div className="dock" key="ai">
              {L.ai.map(([mono, name], j) => (
                <div key={name} className="dock-item" style={{ animationDelay: `${j * 0.05}s` }}>
                  <span className={`dock-icon ${mono === "EL" ? "hot" : ""}`}>{mono}</span>
                  <span className="dock-label">{name}</span>
                </div>
              ))}
            </div>
          ) : (
            <div className="chips" key={c.skillTab + L.skills}>
              {chips.map((n, j) => <span key={n} className="chip" style={{ animationDelay: `${j * 0.04}s` }}>{n}</span>)}
            </div>
          )}
        </div>
      );
    }
    case "community":
      return (
        <div className="face flush">
          <Link className="tilelink" href="/community" aria-label={`${L.comm}: ${L.commMore}`} />
          <span className="work-go" aria-hidden="true"><IconArrow /></span>
          <Img src={IMAGES.communityPhoto} label={L.commPhoto} className="comm-photo" />
          <div className="comm-shade" />
          <div className="comm-text">
            <div style={{ display: "flex", flexWrap: "wrap", gap: 6 }}>
              <span className="pill accent-bg">{L.comm}</span>
            </div>
            <div className="serif comm-title">{L.commTitle}</div>
            <div style={{ fontSize: 13, opacity: 0.85 }}>{L.commMore}</div>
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
          <ul className="insights">
            {L.insights.map(([icon, text]) => (
              <li key={text}><span className="ins-ic" aria-hidden="true">{icon}</span>{text}</li>
            ))}
          </ul>
          {L.aboutPh && <div style={{ fontSize: 14, opacity: 0.7 }}>{L.aboutPh}</div>}
          <dl className="facts">
            {L.facts.map(([k, v]) => (
              <div key={k}><dt>{k}</dt><dd>{v}</dd></div>
            ))}
          </dl>
        </>
      )}
      {id === "skills" && (
        <div className="skills-back" style={{ paddingRight: 36 }}>
          <div><b>{L.skP}.</b> {L.skPText}</div>
          <div><b>{L.skT}.</b> {L.skTText}</div>
        </div>
      )}
    </div>
  );
}
