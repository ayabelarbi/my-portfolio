import type { CSSProperties } from "react";

/** Image with a labelled placeholder while `src` is empty. */
export function Img({ src, label, className, style }: { src?: string; label: string; className: string; style?: CSSProperties }) {
  return (
    <div className={`ph ${className}`} style={style}>
      {src ? <img src={src} alt="" className="cover" /> : label}
    </div>
  );
}

const svg = { width: 20, height: 20, viewBox: "0 0 24 24", fill: "none", stroke: "currentColor", strokeWidth: 2, strokeLinecap: "round" as const, strokeLinejoin: "round" as const, "aria-hidden": true };
export function IconGrid() { return <svg {...svg} width={16} height={16}><rect x="3" y="3" width="7" height="7" rx="1.5" /><rect x="14" y="3" width="7" height="7" rx="1.5" /><rect x="3" y="14" width="7" height="7" rx="1.5" /><rect x="14" y="14" width="7" height="7" rx="1.5" /></svg>; }
export function IconCheck() { return <svg {...svg} width={18} height={18}><path d="m5 12 5 5 9-10" /></svg>; }
export function IconGlobe() { return <svg {...svg} width={19} height={19}><circle cx="12" cy="12" r="9" /><path d="M3 12h18M12 3c2.5 2.5 3.8 5.5 3.8 9s-1.3 6.5-3.8 9c-2.5-2.5-3.8-5.5-3.8-9S9.5 5.5 12 3z" /></svg>; }
export function IconLinkedIn() { return <svg {...svg}><rect x="3" y="3" width="18" height="18" rx="3" /><path d="M8 11v6M8 7.5v.01M12 17v-6M12 13.5c0-1.5 1-2.5 2.5-2.5S17 12 17 13.5V17" /></svg>; }
export function IconGitHub() { return <svg {...svg}><path d="M9 19c-4 1.5-4-2-6-2.5M15 21v-3.5a3 3 0 0 0-.9-2.4c3-.3 6-1.5 6-6.6a5 5 0 0 0-1.4-3.6 4.7 4.7 0 0 0-.1-3.6s-1.1-.3-3.6 1.4a12 12 0 0 0-6.4 0C6.1 1 5 1.3 5 1.3a4.7 4.7 0 0 0-.1 3.6A5 5 0 0 0 3.5 8.5c0 5 3 6.3 6 6.6a3 3 0 0 0-.9 2.4V21" /></svg>; }
export function IconMail() { return <svg {...svg}><rect x="3" y="5" width="18" height="14" rx="2" /><path d="m3 7 9 6 9-6" /></svg>; }
export function IconCalendar() { return <svg {...svg} width={18} height={18}><rect x="3" y="5" width="18" height="16" rx="2.5" /><path d="M3 10h18M8 3v4M16 3v4" /></svg>; }
export function IconArrow() { return <svg {...svg} width={18} height={18}><path d="M7 17 17 7M8 7h9v9" /></svg>; }
export function Folder() { return <span className="folder" aria-hidden="true"><span className="tab" /><span className="body" /></span>; }
