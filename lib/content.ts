/* ------------------------------------------------------------------
 * All the editable content of the portfolio lives in this file.
 * Fill the TODOs, drop images in /public, and redeploy.
 * ------------------------------------------------------------------ */

export type Lang = "en" | "fr";

/** Your links. Leave a value empty ("") to hide that button. */
export const LINKS = {
  email: "", // TODO: "you@example.com"
  linkedin: "", // TODO: "https://www.linkedin.com/in/..."
  github: "", // TODO: "https://github.com/..."
  samaraAppStore: "", // TODO: App Store link of Samara Stories
  kryptospherePost:
    "https://www.linkedin.com/posts/aya-be_apr%C3%A8s-des-mois-dattente-de-pr%C3%A9paration-share-7176883028336484352-md-p/",
  cv: { en: "/cv/Aya_Belarbi_CV_EN.pdf", fr: "/cv/Aya_Belarbi_CV_FR.pdf" },
};

/** Images. Put files in /public and write their path, e.g. "/avatar.png". Empty = placeholder. */
export const IMAGES = {
  avatar: "", // TODO: your Memoji / portrait, square
  avatarLaptop: "", // TODO: Memoji at a laptop (status card)
  communityPhoto: "", // TODO: photo of the Bitcoin round table at Sorbonne
  samaraScreenshot: "", // TODO: App Store screenshot (Experience view)
};

/** "Selected work" carousel. Add an `image` (in /public/work) to each slide. */
export const SLIDES: { label: string; caption: string; bg: string; image?: string }[] = [
  { label: "Samara — App Store page", caption: "SAMARA STORIES · iOS · 2026", bg: "#3B2A1E" },
  { label: "Samara — story reader", caption: "SAMARA STORIES · iOS · 2026", bg: "#4A3526" },
  { label: "Gnosis — onboarding", caption: "GNOSIS APP · FINTECH · 2026", bg: "#13302A" },
  { label: "VeBetterDAO — marketplace", caption: "VEBETTERDAO · WEB3 · 2024–25", bg: "#1C3320" },
  { label: "Dusa — trading", caption: "DUSA LABS · DEFI · 2023–24", bg: "#251D3A" },
];

/** Skills card: monogram + label for the "Tech" and "AI" tabs. */
export const TECH_DOCK: [string, string][] = [
  ["TS", "TypeScript"],
  ["Nx", "React / Next.js"],
  ["Sv", "Svelte 5 · Kit 2"],
  ["iOS", "iOS"],
  ["RN", "React Native / Expo"],
  ["WS", "API · SDK · WebSockets"],
  ["CI", "CI/CD"],
];

export const T = {
  en: {
    hint: "Drag cards to rearrange",
    rearr: "Rearrange",
    done: "Done",
    flip: "Flip card",
    flipHint: "Click to flip",
    langLabel: "Language",
    themeLabel: "Colour theme",
    helloA: "Hello, I'm Aya.",
    helloB: "I take products from",
    helloC: "idea to production.",
    role: "Full-stack & product engineer · Paris",
    exp: "Experience",
    edu: "Education",
    shipped: "Just shipped",
    status: "Open to roles",
    statusSub: "Paris · Remote · EN / FR",
    workA: "Selected",
    workB: "work",
    sayHello: "Say hello",
    clock: "Local time · Paris",
    clockSub: "GMT+1 · usually replies fast",
    comm: "Community",
    commBadge: "Co-founder",
    commTitle: "Bitcoin round table",
    commSub: "Sorbonne Université · with Michel Khazzaka & Pierre Schweitzer",
    commPhoto: "[Event photo]",
    skills: "Skills",
    tProduct: "Product",
    tTech: "Tech",
    tAi: "AI · new",
    skP: "Product framing",
    skPText:
      "user interviews, redesign of critical flows (onboarding, referral, activation, grant & business workflows), UX/UI, product trade-offs, launching from MVP to production, acquisition & growth.",
    skT: "Technical execution",
    skTText:
      "TypeScript, React/Next.js, Svelte 5 / SvelteKit 2, mobile (iOS / React Native / Expo), API/SDK/WebSocket integrations, generative AI (agents, pipelines, RAG/vector DBs, MCP, audio), reliability & CI/CD.",
    prod: ["User interviews", "Onboarding", "Referral", "Activation", "Grant & business workflows", "UX/UI", "Product trade-offs", "MVP → production", "Acquisition & growth"],
    ai: [["Ag", "Agents"], ["Pi", "Pipelines"], ["RAG", "RAG & vector DBs"], ["MCP", "MCP"], ["EL", "Audio (ElevenLabs)"]] as [string, string][],
    about: "About",
    aboutText:
      "Computer science & philosophy at Sorbonne, then fintech & blockchain at ESILV. Since 2021 I've shipped fintech, Web3 and mobile products — and in 2026 I launched my own iOS app, alone.",
    aboutPh: "[One personal line about you]",
    facts: [["Based in", "Paris · Remote"], ["Languages", "French · English"], ["Studied", "Sorbonne · ESILV"], ["Shipping since", "2021"]] as [string, string][],
    samaraBack: "Arabic reading & vocabulary app. Strategy, UX, code, App Store, growth — all me.",
    caseStudy: "Case study →",
    vol: "Volunteering & talks",
    v1: "Lead, H.E.R DAO France",
    v2: "Co-founder, Kryptosphere Sorbonne",
    v3: "Solidity for refugee women",
    v4: "EthCC volunteer",
    year: "[Year]",
    post: "See the event post ↗",
    home: "← Home",
    samLab: "Founder · iOS · 2026",
    samLong: "Arabic reading & vocabulary app. Built and launched alone: strategy, UX, engineering, App Store, growth.",
    gnoLab: "Frontend & product · 2026",
    gnoText: "Onboarding, referrals and gamification with SvelteKit 2 and the Circles SDK.",
    gnoLast: "Last focus: key components for card-issuance conversion.",
    veLab: "Full-stack & blockchain · 2024–25",
    veText: "5M cumulative users · 98% test coverage · automated grant payments.",
    dusaLab: "Full-stack & blockchain · 2023–24",
    dusaText: "Trading interfaces, engagement features, DeFiLlama integration.",
    freeLab: "Freelance & hackathons · 2021 – now",
    freeTitle: "10+ apps in 48 h",
    freeText: "Applied cryptography, blockchain infrastructure, data privacy. 4 awards, 1st at ETHDam.",
    esilv: "Master's in Computer Engineering, Fintech & Blockchain",
    esilvChips: ["Machine learning", "Distributed architectures", "Applied cryptography", "Security"],
    sorb: "Dual Bachelor's in Computer Science & Philosophy",
    sorbSchool: "Sorbonne University",
    sorbChips: ["Algorithms", "Networks", "Formal logic", "Philosophical analysis"],
    screenshot: "[App Store screenshot]",
  },
  fr: {
    hint: "Glisse les cartes pour réorganiser",
    rearr: "Réorganiser",
    done: "Terminé",
    flip: "Retourner la carte",
    flipHint: "Cliquer pour retourner",
    langLabel: "Langue",
    themeLabel: "Thème de couleur",
    helloA: "Bonjour, moi c'est Aya.",
    helloB: "Je mène les produits de",
    helloC: "l'idée à la production.",
    role: "Ingénieure full-stack & produit · Paris",
    exp: "Expériences",
    edu: "Formation",
    shipped: "Tout juste lancé",
    status: "Ouverte aux opportunités",
    statusSub: "Paris · Remote · FR / EN",
    workA: "Projets",
    workB: "choisis",
    sayHello: "Écris-moi",
    clock: "Heure locale · Paris",
    clockSub: "GMT+1 · répond vite",
    comm: "Communauté",
    commBadge: "Cofondatrice",
    commTitle: "Table ronde Bitcoin",
    commSub: "Sorbonne Université · avec Michel Khazzaka & Pierre Schweitzer",
    commPhoto: "[Photo de l'événement]",
    skills: "Compétences",
    tProduct: "Produit",
    tTech: "Tech",
    tAi: "IA · nouveau",
    skP: "Cadrage & Produit",
    skPText:
      "entretiens utilisateurs, refonte de parcours critiques (onboarding, parrainage, activation, workflows de subventions/métier), UX/UI, arbitrages produit, lancement du MVP à la production et acquisition/growth.",
    skT: "Exécution technique",
    skTText:
      "TypeScript, React/Next.js, Svelte 5 / SvelteKit 2, mobile (iOS / React Native / Expo), intégrations API/SDK/WebSockets, IA générative (agents, pipelines, RAG/bases vectorielles, MCP, audio) et fiabilité/CI-CD.",
    prod: ["Entretiens utilisateurs", "Onboarding", "Parrainage", "Activation", "Workflows subventions/métier", "UX/UI", "Arbitrages produit", "MVP → production", "Acquisition & growth"],
    ai: [["Ag", "Agents"], ["Pi", "Pipelines"], ["RAG", "RAG & bases vectorielles"], ["MCP", "MCP"], ["EL", "Audio (ElevenLabs)"]] as [string, string][],
    about: "À propos",
    aboutText:
      "Informatique et philosophie à la Sorbonne, puis fintech et blockchain à l'ESILV. Depuis 2021, je livre des produits fintech, Web3 et mobile — et en 2026 j'ai lancé ma propre app iOS, seule.",
    aboutPh: "[Une phrase perso sur toi]",
    facts: [["Basée à", "Paris · Remote"], ["Langues", "Français · Anglais"], ["Études", "Sorbonne · ESILV"], ["Je livre depuis", "2021"]] as [string, string][],
    samaraBack: "App de lecture et de vocabulaire arabe. Stratégie, UX, code, App Store, croissance — tout par moi.",
    caseStudy: "Étude de cas →",
    vol: "Bénévolat & talks",
    v1: "Lead, H.E.R DAO France",
    v2: "Cofondatrice, Kryptosphere Sorbonne",
    v3: "Solidity pour femmes réfugiées",
    v4: "Bénévole EthCC",
    year: "[Année]",
    post: "Voir le post de l'événement ↗",
    home: "← Accueil",
    samLab: "Fondatrice · iOS · 2026",
    samLong: "App de lecture et de vocabulaire arabe. Conçue et lancée seule : stratégie, UX, développement, App Store, croissance.",
    gnoLab: "Frontend & produit · 2026",
    gnoText: "Onboarding, parrainage et gamification avec SvelteKit 2 et le SDK Circles.",
    gnoLast: "Dernier focus : composants clés pour la conversion à l'émission de carte.",
    veLab: "Full-stack & blockchain · 2024–25",
    veText: "5M utilisateurs cumulés · 98 % de couverture de tests · paiements de subventions automatisés.",
    dusaLab: "Full-stack & blockchain · 2023–24",
    dusaText: "Interfaces de trading, fonctionnalités d'engagement, intégration DeFiLlama.",
    freeLab: "Freelance & hackathons · 2021 – auj.",
    freeTitle: "10+ apps en 48 h",
    freeText: "Cryptographie appliquée, infrastructure blockchain, confidentialité des données. 4 prix, 1re à ETHDam.",
    esilv: "Master Ingénierie informatique, Fintech & Blockchain",
    esilvChips: ["Machine learning", "Architectures distribuées", "Cryptographie appliquée", "Sécurité"],
    sorb: "Double licence Informatique & Philosophie",
    sorbSchool: "Sorbonne Université",
    sorbChips: ["Algorithmique", "Réseaux", "Logique formelle", "Analyse philosophique"],
    screenshot: "[Capture App Store]",
  },
};

export type Dict = (typeof T)["en"];

export const THEMES = {
  ivoire: { name: "Ivory", dot: "#B23A64", dark: false },
  bleu: { name: "Blue", dot: "#4F6FE0", dark: false },
  lilas: { name: "Lilac", dot: "#6A55DD", dark: false },
  nuit: { name: "Night", dot: "#2A2826", dark: true },
} as const;

export type ThemeKey = keyof typeof THEMES;
