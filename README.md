# Aya Belarbi — Portfolio

Bento portfolio built with **Next.js 16 (React 19, TypeScript)**. No database, no API key: it deploys to Vercel as a static site.

Features: flip cards, "Selected work" carousel, Experience / Education folders, drag-and-drop rearranging (desktop), 4 colour themes, EN / FR, mobile layout, live Paris clock, [Thinking Orbs](https://libraries.dev/orbs) status indicator.

## Run it locally

```bash
npm install
npm run dev        # http://localhost:3000
```

## Deploy on Vercel

1. Push this folder to a new GitHub repository.
2. On [vercel.com](https://vercel.com) → **Add New… → Project** → import the repository.
3. Keep the defaults (Framework: Next.js) → **Deploy**.

Every push to `main` then redeploys automatically. Add your domain in **Project → Settings → Domains**.

## Edit the content

Everything you will want to change is in **`lib/content.ts`**:

| What | Where |
|---|---|
| Email, LinkedIn, GitHub, App Store link | `LINKS` |
| Avatar, Memoji at laptop, event photo, App Store screenshot | `IMAGES` (files go in `/public`) |
| Carousel screens | `SLIDES` → add `image: "/work/samara-1.jpg"` (files in `/public/work`) |
| All texts, in English and French | `T.en` / `T.fr` |
| Tech tab of the Skills card | `TECH_DOCK` |

Empty values show a placeholder (`[Memoji]`, `[Event photo]`…) or hide the button, so the site never breaks while you fill it in.

The CVs are served from `/public/cv/` — replace the two PDFs to update them.

## Where things live

```
app/layout.tsx        page <head>: title, description, fonts
app/globals.css       themes (colours), layout, responsive rules, animations
components/Portfolio.tsx  the bento: cards, flip, carousel, rearrange, sub-views
lib/content.ts        all the content
public/               CVs, images
```

Notes
- Layout changes made with **Rearrange** are not saved: reloading brings the default layout back. Theme and language are remembered.
- Rearranging is hidden on touch screens and narrow windows.
- Animations are turned off for visitors who ask for reduced motion.
