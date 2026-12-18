"use client";

import { createContext, useContext, useEffect, useLayoutEffect, useRef, useState } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { ThinkingOrb } from "thinking-orbs";
import { LINKS, T, THEMES, type Dict, type Lang, type ThemeKey } from "@/lib/content";
import { IconCheck, IconGlobe, IconGrid } from "./ui";

type Ctx = {
  theme: ThemeKey;
  lang: Lang;
  L: Dict;
  edit: boolean;
  setEdit: (v: boolean) => void;
};

const ShellCtx = createContext<Ctx | null>(null);
export function useShell() {
  const c = useContext(ShellCtx);
  if (!c) throw new Error("useShell must be used inside <Shell>");
  return c;
}

/** Page frame shared by every route: theme, language, header. Kept mounted across navigation. */
export default function Shell({ children }: { children: React.ReactNode }) {
  const [theme, setTheme] = useState<ThemeKey>("ivoire");
  const [lang, setLang] = useState<Lang>("en");
  const [langOpen, setLangOpen] = useState(false);
  const [menuLeft, setMenuLeft] = useState(false);
  const globe = useRef<HTMLButtonElement>(null);
  const [edit, setEdit] = useState(false);
  const pathname = usePathname();
  const L = T[lang];

  // Restore theme & language (the bento layout is never saved: reload = default layout).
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
    // The page colour also goes on <html>, so pulling past the top or bottom (iOS bounce)
    // and the browser bar show the theme colour instead of white.
    document.documentElement.dataset.theme = theme;
    const page = getComputedStyle(document.documentElement).getPropertyValue("--page").trim();
    document.querySelectorAll('meta[name="theme-color"]').forEach((m) => m.setAttribute("content", page));
  }, [theme]);
  useEffect(() => { setEdit(false); }, [pathname]);

  // Open the language menu on the side where it fits on screen.
  useLayoutEffect(() => {
    if (!langOpen || !globe.current) return;
    const r = globe.current.getBoundingClientRect();
    setMenuLeft(r.right < 180);
  }, [langOpen]);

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

  return (
    <ShellCtx.Provider value={{ theme, lang, L, edit, setEdit }}>
      <div className="page" data-theme={theme}>
        <div className="wrap">
          <header className={`bar ${pathname === "/" ? "" : "hidden-sub"}`}>
            <div className="brand-row">
              <Link href="/" className="serif brand">Aya Belarbi<span className="accent">.</span></Link>
              <span className="open-pill">
                <ThinkingOrb state="working" size={20} theme={THEMES[theme].dark ? "dark" : "light"} color={THEMES[theme].dark ? undefined : THEMES[theme].dot} />
                <span>{L.open}</span>
                <span className="muted">· {L.openSub}</span>
              </span>
            </div>
            <div className="tools">
              {pathname === "/" && (
                <button className={`tb rearrange ${edit ? "on" : ""}`} aria-pressed={edit} aria-label={edit ? L.done : L.rearr} onClick={() => setEdit(!edit)}>
                  {edit ? <IconCheck /> : <IconGrid />}<span className="tb-label">{edit ? L.done : L.rearr}</span>
                </button>
              )}
              <div className="menu-wrap">
                <button ref={globe} className="tb icon" aria-haspopup="menu" aria-expanded={langOpen} aria-label={L.langLabel} onClick={() => setLangOpen(!langOpen)}>
                  <IconGlobe />
                </button>
                {langOpen && (
                  <div className={`menu ${menuLeft ? "align-left" : ""}`} role="menu">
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
          <main className={`panel ${pathname === "/" ? "" : "bare"}`}>{children}</main>
        </div>
      </div>
    </ShellCtx.Provider>
  );
}
