/* ------------------------------------------------------------------
 * All the editable content of the portfolio lives in this file.
 * Fill the TODOs, drop images in /public, and redeploy.
 * ------------------------------------------------------------------ */

export type Lang = "en" | "fr";

/** Your links. Leave a value empty ("") to hide that button. */
export const LINKS = {
  email: "aya.belarbi16@gmail.com",
  linkedin: "https://www.linkedin.com/in/aya-belarbi/",
  github: "https://github.com/ayabelarbi",
  samaraAppStore: "https://apps.apple.com/ci/app/samara-stories-lire-larabe/id6798348257",
  gnosis: "https://app.gnosis.io/welcome",
  dusa: "https://dusa.io/",
  cal: "https://cal.com/aya-l6frwo",
  vbdRewards: "https://docs.vebetterdao.org/developer-guides/reward-distribution/manage-distributors-funds",
  esilvFintech: "https://esilv.fr/en/programmes/fintech/",
  vebetterdao: "https://governance.vebetterdao.org/",
  refugeePost: "https://www.linkedin.com/posts/aya-be_this-month-thanks-to-rachel-man-i-have-been-ugcPost-7003081618277957632-P91O/",
  kryptospherePost: "https://www.linkedin.com/posts/aya-be_apr%C3%A8s-des-mois-dattente-de-pr%C3%A9paration-share-7176883028336484352-md-p/",
  sorbonne: "https://www.sorbonne-universite.fr/",
  cv: { en: "/cv/Aya_Belarbi_CV_EN.pdf", fr: "/cv/Aya_Belarbi_CV_FR.pdf" },
};

/** Images. Put files in /public and write their path, e.g. "/community.jpg". Empty = placeholder. */
export const IMAGES = {
  communityPhoto: "/work/kryptosphere-bitcoin.webp", // Bitcoin conference poster (Kryptosphere × Sorbonne)
  samaraScreenshot: "/work/samara-icon.webp", // Samara app icon (Experience page)
};

/**
 * "Selected work" carousel — one slide per project.
 * `id` must match an experience below: clicking the slide opens /experience#id.
 * Add an `image` (in /public/work) to replace the placeholder.
 * `phone: true` shows a phone screenshot whole, centred, instead of filling the slide.
 */
export const SLIDES: { id: ExperienceId; label: string; caption: string; bg: string; image?: string; phone?: boolean; icon?: boolean }[] = [
  { id: "samara", label: "Samara Stories, app icon", caption: "SAMARA STORIES · iOS · 2026", bg: "linear-gradient(160deg, #D9C8B0 0%, #A8957C 60%, #6E604F 100%)", image: "/work/samara-icon.webp", icon: true },
  { id: "gnosis", label: "Gnosis App, welcome screen", caption: "GNOSIS APP · FINTECH · 2026", bg: "linear-gradient(160deg, #14105A 0%, #3A2BB8 45%, #FF6A2B 100%)", image: "/work/gnosis-welcome.webp", phone: true },
  { id: "vebetter", label: "VeBetterDAO, marketplace", caption: "VEBETTERDAO · WEB3 · 2024–25", bg: "#1C3320", image: "/work/vebetterdao.webp" },
  { id: "dusa", label: "Dusa Labs, trading", caption: "DUSA LABS · DEFI · 2023–24", bg: "#251D3A", image: "/work/dusa.webp" },
];

/** Gnosis case study: the invitation flow, one screen per step (shown on /experience). */
export const GNOSIS_FLOW: { image: string; wide?: boolean; en: string; fr: string }[] = [
  { image: "/work/gnosis-invites.webp", en: "Track open & accepted invites", fr: "Suivre ses invitations" },
  { image: "/work/gnosis-create-invite.webp", en: "Create an invite", fr: "Créer une invitation" },
  { image: "/work/gnosis-passkey.webp", en: "Confirm with a passkey", fr: "Confirmer avec une passkey" },
  { image: "/work/gnosis-share.webp", wide: true, en: "Share the link", fr: "Partager le lien" },
];

export type ExperienceId = "samara" | "gnosis" | "vebetter" | "dusa" | "freelance";

/**
 * Experience hub filters. A key links experiences together: the home "aya builds" links,
 * and the "What I learned" pills shared by 2+ experiences, open /experience?f=<key>.
 */
export const FILTERS: Record<string, { en: string; fr: string }> = {
  product: { en: "Product engineering", fr: "Ingénierie produit" },
  integration: { en: "Integration engineer", fr: "Ingénieure intégration" },
  pixel: { en: "Pixel-perfect UX/UI", fr: "UX/UI au pixel près" },
  backend: { en: "Secure backends", fr: "Backends sécurisés" },
  fast: { en: "Fast-paced products", fr: "Produits à rythme rapide" },
  blockchain: { en: "Blockchain", fr: "Blockchain" },
  react: { en: "React · TypeScript", fr: "React · TypeScript" },
};
/** Which filters each experience matches. */
export const XP_KEYS: Record<ExperienceId, string[]> = {
  samara: ["product", "pixel", "fast"],
  gnosis: ["product", "integration", "pixel", "fast", "blockchain"],
  vebetter: ["product", "backend", "pixel", "react", "blockchain"],
  dusa: ["integration", "react", "blockchain"],
  freelance: ["integration", "blockchain"],
};
/** Filter key of each "What I learned" pill, in the same order as the case's tags (null = not a filter). */
export const TAG_KEYS: Partial<Record<ExperienceId, (string | null)[]>> = {
  samara: [null, null, null, null, null],
  gnosis: ["integration", null, "pixel", null, null, null],
  vebetter: [null, null, null, "react", "blockchain"],
  dusa: ["integration", null, "react", "blockchain", null],
};


/** Community & volunteering (/community). Empty text → a placeholder is shown, fill it in. */
export const COMMUNITY: {
  id: string; org: string | { en: string; fr: string }; years: string; big?: boolean; image?: string;
  role: { en: string; fr: string }; text: { en: string; fr: string }; impact?: { en: string; fr: string };
  link?: { href: string; en: string; fr: string };
}[] = [
  {
    id: "herdao", org: "H.E.R DAO", years: "2022–24", big: true,
    role: { en: "Co-lead, France", fr: "Co-responsable France" },
    text: {
      en: "Co-led the French chapter of H.E.R DAO, a community bringing more women into tech and Web3. Organised a 4-week online coding workshop, online and in-person conferences, and co-organised a hacker house bringing together women from around the world with a scholarship program.",
      fr: "Co-direction de l'antenne française de H.E.R DAO, une communauté qui fait entrer plus de femmes dans la tech et le Web3. Organisation d'un workshop de code en ligne sur 4 semaines, de conférences en ligne et en présentiel, et co-organisation d'une hacker house réunissant des femmes du monde entier avec un programme de scholarship.",
    },
    impact: { en: "7+ conferences · 4-week workshop · 1 hacker house · 8 scholarships", fr: "7+ conférences · Workshop 4 semaines · 1 hacker house · 8 bourses" },
  },
  {
    id: "kryptosphere", org: "Kryptosphere Sorbonne", years: "2024", image: "/work/kryptosphere-bitcoin.webp",
    role: { en: "Co-founder", fr: "Cofondatrice" },
    text: {
      en: "Organised the first Bitcoin conference at Sorbonne Université (March 2024), with Michel Khazzaka, Pierre Schweitzer and Ryan Thibaut.",
      fr: "Organisation de la première conférence Bitcoin à Sorbonne Université (mars 2024), avec Michel Khazzaka, Pierre Schweitzer et Ryan Thibaut.",
    },
    link: { href: LINKS.kryptospherePost, en: "See the post ↗", fr: "Voir le post ↗" },
  },
  {
    id: "refugees", org: { en: "Coding for refugee women", fr: "Code pour femmes réfugiées" }, years: "2022",
    role: { en: "Volunteer teacher · WemanConnect", fr: "Professeure bénévole · WemanConnect" },
    text: {
      en: "I volunteered to teach code to refugee women in the WemanConnect bootcamp: free coding bootcamps that help underprivileged young women reach their career potential.",
      fr: "J'ai enseigné le code bénévolement à des femmes réfugiées, dans le bootcamp WemanConnect : des bootcamps de code gratuits qui aident des jeunes femmes défavorisées à réaliser leur potentiel professionnel.",
    },
    link: { href: LINKS.refugeePost, en: "See the post ↗", fr: "Voir le post ↗" },
  },
  {
    id: "ethcc", org: "EthCC", years: "2021",
    role: { en: "Volunteer", fr: "Bénévole" },
    text: {
      en: "Volunteer at EthCC in Paris, the largest Ethereum conference in Europe.",
      fr: "Bénévole à l'EthCC à Paris, la plus grande conférence Ethereum d'Europe.",
    },
  },
];

export type ProjectKind = "hackathon" | "mvp" | "side";

/** Hackathons, MVPs and side projects (/projects). Empty text → a placeholder is shown, fill it in. */
export const PROJECTS: {
  id: string; kind: ProjectKind; title: string; year: string;
  award?: { en: string; fr: string }; where?: string;
  text: { en: string; fr: string }; tags?: string[];
  link?: { href: string; kind: "project" | "code" | "video" };
  /** Sort key only (YYYY-MM-DD, newest first on the page). Leave empty if unknown: the card goes last. */
  date?: string;
  whereUrl?: string;
}[] = [
  {
    id: "fuzionzk", date: "2023-05-21", kind: "hackathon", title: "Fuzion ZK", where: "ETHDam", year: "2023",
    award: { en: "Best integration & use case", fr: "Meilleure intégration & use case" },
    text: {
      en: "Swap tokens at the best rate without exposing your data: 1inch Fusion meets Railgun's zero-knowledge privacy, gasless on Polygon.",
      fr: "Échanger des tokens au meilleur prix sans exposer ses données : 1inch Fusion associé à la confidentialité zero-knowledge de Railgun, sans frais de gas sur Polygon.",
    },
    link: { href: "https://taikai.network/cryptocanal/hackathons/ethdam/projects/clhxbydpd114475401y9p5pw6ksx/idea", kind: "project" },
  },
  {
    id: "buzz", date: "2024-07-12", kind: "hackathon", title: "Buzz", where: "ETHGlobal Brussels", year: "2024",
    award: { en: "2 sponsor prizes", fr: "2 prix partenaires" },
    text: {
      en: "A reputation score for DeFi wallets. Real users earn NFTs as they level up from DeFi Explorer to DeFi Degen; bots and fake wallets get flagged.",
      fr: "Un score de réputation pour les wallets DeFi. Les vrais utilisateurs gagnent des NFT en passant de DeFi Explorer à DeFi Degen ; les bots et faux wallets sont repérés.",
    },
    link: { href: "https://ethglobal.com/showcase/buzz-kvzt0", kind: "project" },
  },
  {
    id: "parity", date: "2023-07-21", kind: "hackathon", title: "Parity", where: "ETHGlobal Paris", year: "2023",
    award: { en: "Finalist · UMA prize", fr: "Finaliste · prix UMA" },
    text: {
      en: "Glassdoor, but decentralised and truly private: check salaries and review employers anonymously, thanks to zero-knowledge proofs.",
      fr: "Un Glassdoor décentralisé et vraiment privé : comparer les salaires et noter les employeurs en restant anonyme, grâce aux preuves à divulgation nulle.",
    },
    link: { href: "https://ethglobal.com/showcase/parity-b6mkg", kind: "project" },
  },
  {
    id: "atomik", date: "2023-07-09", kind: "hackathon", title: "AtomiK", where: "ETHBarcelona", year: "2023",
    award: { en: "Best Privacy ZK project", fr: "Meilleur projet Privacy ZK" },
    text: {
      en: "A decentralised exchange that uses privacy tech to swap assets safely between two blockchains.",
      fr: "Un exchange décentralisé qui utilise des technologies de confidentialité pour échanger des actifs entre deux blockchains, en toute sécurité.",
    },
    link: { href: "https://devfolio.co/projects/atomik-6808", kind: "project" },
  },
  {
    id: "nftlife", date: "2022-10-01", kind: "hackathon", title: "NFT Life", where: "WomenHack Lisbon", year: "2022",
    award: { en: "2nd place", fr: "2e place" },
    text: {
      en: "A marketplace for hackathon code, traded as NFTs, where intellectual property stays open source.",
      fr: "Une marketplace de code de hackathon, échangé sous forme de NFT, où la propriété intellectuelle reste open source.",
    },
    link: { href: "https://taikai.network/womenhack/hackathons/womenhack-lisbon/projects/cl9wwwmhn153231801vmoag60mib/idea", kind: "project" },
  },
  {
    id: "blockchain-c", date: "2020-06-01", kind: "side", title: "Blockchain voting", where: "Sorbonne", whereUrl: "https://www.sorbonne-universite.fr/", year: "2020", tags: ["C", "Proof of Work"],
    text: {
      en: "A proof-of-work blockchain written from scratch in C, to run electronic votes.",
      fr: "Une blockchain en proof of work codée de zéro en C, pour organiser des votes électroniques.",
    },
    link: { href: "https://github.com/ayabelarbi/BlockchainElectronicVoting", kind: "code" },
  },
  {
    id: "grinding-grans", date: "2023-06-01", kind: "side", title: "Grinding Grans", where: "17Mars", whereUrl: "https://17mars.com/", year: "2023", tags: ["Front-end", "NFT"],
    text: {
      en: "End-of-bachelor internship at the motion design agency 17Mars: I built the prototype designs of an art marketplace, including the purchase of digitised artworks as NFTs.",
      fr: "Stage de fin de licence à l'agence de motion design 17Mars : intégration des maquettes d'une marketplace d'art, jusqu'à l'achat d'œuvres numérisées en NFT.",
    },
    link: { href: "https://17mars.com/lab/grindingrans-2/", kind: "project" },
  },
  {
    id: "birdy", date: "2023-05-06", kind: "side", title: "Birdy", where: "Sorbonne", whereUrl: "https://www.sorbonne-universite.fr/", year: "2023", tags: ["React", "Express", "MongoDB"],
    text: {
      en: "My first social network: users follow each other, post, like and comment.",
      fr: "Mon premier réseau social : on s'abonne à d'autres utilisateurs, on publie, on like et on commente.",
    },
    link: { href: "https://github.com/ayabelarbi/BirdyApp", kind: "code" },
  },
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
    open: "Open to roles",
    openSub: "Paris · Remote",
    helloA: "Hi, I'm Aya.",
    helloB: "I take ideas from",
    helloC: "concept to production.",
    role: "Full-stack & product engineer",
    exp: "Experience",
    edu: "Education",
    projTile: "Side projects",
    projTileTitle: "5 hackathons",
    pSee: "See the project ↗",
    pCode: "See the code ↗",
    pVideo: "Watch the video ↗",
    projTileSub: "Prizes · Side projects",
    projects: "Projects",
    projYears: "Hackathons & side projects",
    pAll: "All",
    pHack: "Hackathons",
    pMvp: "MVPs",
    pSide: "Side projects",
    projTodo: "[One line: what you built]",
    freeMore: "Hackathons & projects",
    appStore: "App Store ↗",
    meLab: "That's me",
    meSub: "Move your mouse",
    workA: "Selected",
    workB: "work",
    workCta: "See the experience",
    sayHello: "Get in touch",
    bookCall: "Book a call",
    learned: "What I learned",
    clock: "Local time · Paris",
    clockSub: "GMT+1 · quick replies",
    comm: "Community",
    commBadge: "Co-founder",
    commTitle: "Community & impact",
    commSub: "Sorbonne Université · March 2024 · with Michel Khazzaka & Pierre Schweitzer",
    commMore: "H.E.R DAO · Kryptosphere · Coding for refugee women · EthCC",
    commImpact: "[Your impact: members, events, partnerships, results…]",
    commYears: "Volunteering, communities & talks",
    commPhoto: "[Event photo]",
    skills: "Skills",
    tProduct: "Product",
    tTech: "Tech",
    tAi: "AI",
    skP: "Product",
    skPText:
      "product discovery & user interviews, redesign of critical user journeys (onboarding, referral), UX/UI, prioritization & product trade-offs, launching from MVP to production, growth & acquisition.",
    skT: "Engineering",
    skTText:
      "TypeScript, React/Next.js, Svelte 5 / SvelteKit 2, mobile (iOS / React Native / Expo), APIs, webhooks, auth & common integration patterns, WebSockets, generative AI (agents, pipelines, RAG/vector DBs, MCP, audio), reliability & CI/CD.",
    prod: ["Product discovery", "User research", "User journey redesign", "Onboarding & referral", "UX/UI", "Prioritization & trade-offs", "MVP → production", "Growth & acquisition"],
    tech: ["TypeScript", "React / Next.js", "Svelte 5 / SvelteKit 2", "iOS", "React Native / Expo", "REST APIs & webhooks", "Auth", "Integration patterns", "WebSockets", "CI/CD"],
    ai: [["Ag", "Agents"], ["Pi", "Pipelines"], ["RAG", "RAG & vector DBs"], ["MCP", "MCP"], ["EL", "Audio (ElevenLabs)"]] as [string, string][],
    more: "Other experiences",
    allXp: "All",
    about: "About",
    aboutText: "",
    insights: [
      ["📱", "Shipped an iOS app end to end"],
      ["🪄", "Pixel-perfect UX/UI"],
      ["💳", "Worked with 3 fintechs"],
      ["🎯", "Mission-driven: real impact on people's lives"],
    ] as [string, string][],
    aboutPh: "",
    facts: [["Based in", "Paris · Remote"], ["Languages", "French · English"], ["Hobbies", "Hiking · Travel · Gym · Learning languages"], ["Experience", "4+ years"]] as [string, string][],
    vol: "Volunteering & talks",
    v1: "Lead, H.E.R DAO France",
    v2: "Co-founder, Kryptosphere Sorbonne",
    v3: "Taught code to refugee women",
    v4: "EthCC volunteer",
    year: "[Year]",
    post: "Bitcoin conference post ↗",
    home: "← Home",
    xpTabs: "Experiences",
    samCat: "EdTech · iOS app",
    veCat: "Web3 · Impact apps",
    vePres: "cumulative users",
    dusaCat: "DeFi · Web app",
    dusaPres: "Trading interfaces · DeFiLlama integration",
    freeCat: "Freelance · Hackathons",
    freePres: "apps built in 48-hour hackathons",
    yearLab: "Year",
    samLab: "Founder & product engineer · iOS · 2026",
    samLong: "Arabic reading & vocabulary app. Built and launched alone: strategy, UX, engineering, App Store, growth.",
    gnoLab: "Frontend & product engineer · Jan to Jul 2026",
    gnoText: "A money app built on the Circles protocol: create your own money, join communities, spend with a Visa card.",
    samCase: {
      kicker: "",
      headline: "Learn 1,000 words through reading and spaced repetition, and become fluent in any language.",
      tags: ["Shipping an iOS app end to end", "React Native", "Supabase", "GEO / SEO", "App Store"],
      category: "EdTech · iOS app",
      year: "Year: 2026",
      role: "Role: Founder & product engineer",
      roleText: "Built and launched alone: strategy, UX, engineering, App Store, growth.",
      chapters: [
        { title: "Onboarding", line: "From download to the first story in a few taps.", detail: "A short onboarding that sets the learner's level and gets them reading their first story right away." },
        { title: "Reading Center", line: "Stories to learn words in context.", detail: "Stories matched to the learner's level, so new vocabulary is picked up in context instead of from lists." },
        { title: "Memorization Center", line: "Spaced repetition to make words stick.", detail: "Words met while reading come back at the right moment, with spaced repetition, until they are remembered for good." },
      ],
    },
    gnoCase: {
      headline: "A money app built on the Circles protocol: the new generation of money.",
      tags: ["Protocol integration (Circles SDK)", "Webhooks & real-time data", "Pixel-perfect UI", "User interviews · PMF", "SvelteKit 2 · Svelte 5", "Fintech"],
      category: "Fintech · Mobile app",
      year: "Year: 2026",
      role: "Role: Frontend & product engineer",
      roleText: "I worked hand in hand with product and engineering, from the flow to the shipped component: SvelteKit 2, Svelte 5, the Circles SDK, and webhooks so users see their money move instantly.",
      chapters: [
        { title: "Invitation system", line: "A new way to invite friends, end to end.", detail: "Front-end integration of the new invite mechanism: create an invite, confirm it with a passkey, share the link, track who joined. The stake: 3,000+ active users moving from the old invitation system to the new one." },
        { title: "Rewards", line: "gCRC rewards that work like cashback.", detail: "Integration of a new money protocol in the app: users earn gCRC rewards on their activity, on the principle of cashback." },
        { title: "Card conversion", line: "More users becoming card holders.", detail: "Paired with product on the key components that turn app users into Visa card holders, to raise the card-holder conversion rate." },
        { title: "User interviews", line: "Calling users to understand who they are.", detail: "Ran user call interviews to discover who Gnosis App users are, why they come and what holds them back. What we learned fed straight into product decisions, to shape product-market fit." },
      ],
    },
    gnoFlow: "The invitation flow I built",
    gnoLink: "Gnosis App ↗",
    veLab: "Full-stack & blockchain engineer · 2024–25",
    veText: "Interfaces for 5M cumulative users, a secure backend for staged grant payments, 98% test coverage.",
    veLink: "VeBetterDAO ↗",
    veCase: {
      headline: "A platform that rewards eco-friendly actions: users vote every week for the best apps, which receive funding to redistribute to their communities.",
      tags: ["Building for 5M users", "Solidity", "98% test coverage", "React · TypeScript", "Blockchain · VeChain"],
      category: "Web3 · Governance platform",
      year: "Year: 2024–25",
      role: "Role: Full-stack & blockchain engineer",
      roleText: "Full-stack development inside a 6-person team: endorsement system, VePassport, creator wallet, treasury integration, UX improvements, and CI/CD quality.",
      chapters: [
        { title: "App Onboarding", line: "Letting app creators join the marketplace on their own.", detail: "Built the sign-up flow for app creators: they fill a form, get a digital pass, and collect community votes to unlock weekly funding. No admin needed." },
        { title: "Reward distribution", line: "Giving app creators control over their funds.", detail: "Each week, apps receive B3TR and split it between a rewards pool for their users and a treasury for operations. From one dashboard, creators refill the pool, withdraw, or pause distribution.", link: [LINKS.vbdRewards, "Read the docs ↗"] as [string, string] },
        { title: "Milestone-based grants", line: "A secure backend that pays app developers step by step.", detail: "Designed the grant request and tracking flow, and a secure backend that automates staged grant payments to app developers once milestones are validated and eligibility criteria are met." },
        { title: "UX & Frontend", line: "Dark mode, countdown timer, and polished UI.", detail: "Designed and shipped dark mode, a live countdown for voting deadlines, clearer error messages, and streamlined components, all initiated on my own to improve the daily experience." },
      ],
    },
    dusaLab: "Full-stack & blockchain engineer · 2023–24",
    dusaText: "Trading interfaces and engagement features for a decentralised exchange, DeFiLlama integration, user docs.",
    dusaLink: "dusa.io ↗",
    dusaCase: {
      headline: "A decentralised exchange (AMM) on the Massa blockchain, built to make DeFi more accessible and secure.",
      tags: ["Protocol integration (DeFiLlama)", "DeFi · AMM", "React · TypeScript", "Blockchain · Massa", "Docs with Algolia"],
      category: "DeFi · Web app",
      year: "Year: 2023–24",
      role: "Role: Full-stack & blockchain engineer",
      roleText: "Full-stack development: trading interfaces, points system with Discord integration, DeFiLlama adapter, technical documentation with Algolia search.",
      chapters: [
        { title: "Trading Interface", line: "A new liquidity UI with live charts and APR estimates.", detail: "Redesigned the add-liquidity page inspired by Osmosis: interactive price charts (Recharts), estimated APR, adjustable price ranges, and real-time pool data, making it easier for users to provide liquidity." },
        { title: "Points & Engagement", line: "A loyalty system connecting Discord roles to on-chain rewards.", detail: "Built a points page where users connect their wallet, link their Discord account, and sign a transaction to verify identity. Discord roles (ambassador, OG Duser…) translate into bonus points, with a leaderboard and referral links to grow the community." },
        { title: "DeFiLlama Integration", line: "Publishing Dusa's metrics on the leading DeFi aggregator.", detail: "Wrote adapter code to extract TVL and transaction volume from the Dusa protocol and push them to DeFiLlama, giving traders and liquidity providers the visibility they need to make informed decisions." },
      ],
    },
    freeLab: "Freelance & hackathons · since 2021",
    freeTitle: "10+ apps in 48 h",
    freeText: "Blockchain, cryptography and data privacy. Prizes at ETHDam, ETHBarcelona, ETHGlobal and WomenHack.",
    esilv: "Master's in Computer Engineering, Fintech & Blockchain",
    esilvChips: ["Machine learning", "Distributed architectures", "Applied cryptography", "Security"],
    sorb: "Dual Bachelor's in Computer Science & Philosophy",
    sorbSchool: "Sorbonne University",
    sorbChips: ["Algorithms", "Networks", "Formal logic", "Philosophical analysis"],
    screenshot: "[App Store screenshot]",
  },
  fr: {
    hint: "Glissez les cartes pour réorganiser",
    rearr: "Réorganiser",
    done: "Terminé",
    flip: "Retourner la carte",
    flipHint: "Cliquer pour retourner",
    langLabel: "Langue",
    themeLabel: "Thème de couleur",
    open: "Ouverte aux opportunités",
    openSub: "Paris · Remote",
    helloA: "Bonjour, moi c'est Aya.",
    helloB: "Je mène les idées du",
    helloC: "concept à la production.",
    role: "Ingénieure full-stack & produit",
    exp: "Expériences",
    edu: "Formation",
    projTile: "Projets perso",
    projTileTitle: "5 hackathons",
    pSee: "Voir le projet ↗",
    pCode: "Voir le code ↗",
    pVideo: "Voir la vidéo ↗",
    projTileSub: "Prix · Projets perso",
    projects: "Projets",
    projYears: "Hackathons & projets perso",
    pAll: "Tout",
    pHack: "Hackathons",
    pMvp: "MVP",
    pSide: "Projets perso",
    projTodo: "[En une ligne : ce que tu as construit]",
    freeMore: "Hackathons & projets",
    appStore: "App Store ↗",
    meLab: "C'est moi",
    meSub: "Bougez la souris",
    workA: "Projets",
    workB: "choisis",
    workCta: "Voir l'expérience",
    sayHello: "Écrivez-moi",
    bookCall: "Réserver un appel",
    learned: "Ce que j'ai appris",
    clock: "Heure locale · Paris",
    clockSub: "GMT+1 · réponse rapide",
    comm: "Communauté",
    commBadge: "Cofondatrice",
    commTitle: "Communauté & impact",
    commSub: "Sorbonne Université · mars 2024 · avec Michel Khazzaka & Pierre Schweitzer",
    commMore: "H.E.R DAO · Kryptosphere · Code pour femmes réfugiées · EthCC",
    commImpact: "[Ton impact : membres, événements, partenariats, résultats…]",
    commYears: "Bénévolat, communautés & talks",
    commPhoto: "[Photo de l'événement]",
    skills: "Compétences",
    tProduct: "Produit",
    tTech: "Tech",
    tAi: "IA",
    skP: "Produit",
    skPText:
      "product discovery & entretiens utilisateurs, refonte de parcours critiques (onboarding, parrainage), UX/UI, priorisation & arbitrages produit, lancement du MVP à la production, growth & acquisition.",
    skT: "Ingénierie",
    skTText:
      "TypeScript, React/Next.js, Svelte 5 / SvelteKit 2, mobile (iOS / React Native / Expo), APIs, webhooks, authentification & patterns d'intégration courants, WebSockets, IA générative (agents, pipelines, RAG/bases vectorielles, MCP, audio), fiabilité & CI/CD.",
    prod: ["Product discovery", "Recherche utilisateur", "Refonte de parcours", "Onboarding & parrainage", "UX/UI", "Priorisation & arbitrages", "MVP → production", "Growth & acquisition"],
    tech: ["TypeScript", "React / Next.js", "Svelte 5 / SvelteKit 2", "iOS", "React Native / Expo", "APIs REST & webhooks", "Authentification", "Patterns d'intégration", "WebSockets", "CI/CD"],
    ai: [["Ag", "Agents"], ["Pi", "Pipelines"], ["RAG", "RAG & bases vectorielles"], ["MCP", "MCP"], ["EL", "Audio (ElevenLabs)"]] as [string, string][],
    more: "Autres expériences",
    allXp: "Tout",
    about: "À propos",
    aboutText: "",
    insights: [
      ["📱", "Une app iOS livrée de A à Z"],
      ["🪄", "UX/UI au pixel près"],
      ["💳", "3 fintechs accompagnées"],
      ["🎯", "Orientée mission : un vrai impact sur la vie des gens"],
    ] as [string, string][],
    aboutPh: "",
    facts: [["Basée à", "Paris · Remote"], ["Langues", "Français · Anglais"], ["Loisirs", "Randonnée · Voyages · Sport · Apprendre des langues"], ["Expérience", "4+ ans"]] as [string, string][],
    vol: "Bénévolat & talks",
    v1: "Lead, H.E.R DAO France",
    v2: "Cofondatrice, Kryptosphere Sorbonne",
    v3: "Cours de code à des femmes réfugiées",
    v4: "Bénévole EthCC",
    year: "[Année]",
    post: "Post de la conférence Bitcoin ↗",
    home: "← Accueil",
    xpTabs: "Expériences",
    samCat: "EdTech · App iOS",
    veCat: "Web3 · Apps à impact",
    vePres: "utilisateurs cumulés",
    dusaCat: "DeFi · App web",
    dusaPres: "Interfaces de trading · intégration DeFiLlama",
    freeCat: "Freelance · Hackathons",
    freePres: "apps construites en hackathons de 48 h",
    yearLab: "Année",
    samLab: "Fondatrice & ingénieure produit · iOS · 2026",
    samLong: "App de lecture et de vocabulaire arabe. Conçue et lancée seule : stratégie, UX, développement, App Store, croissance.",
    gnoLab: "Ingénieure frontend & produit · janv. à juil. 2026",
    gnoText: "Une app de paiement sur le protocole Circles : créer sa propre monnaie, rejoindre des communautés, payer avec une carte Visa.",
    samCase: {
      kicker: "",
      headline: "Acquérir 1 000 mots de vocabulaire par la lecture et la répétition espacée, pour devenir fluide dans n'importe quelle langue.",
      tags: ["Livrer une app iOS de A à Z", "React Native", "Supabase", "GEO / SEO", "App Store"],
      category: "EdTech · App iOS",
      year: "Année : 2026",
      role: "Rôle : fondatrice & ingénieure produit",
      roleText: "Conçue et lancée seule : stratégie, UX, développement, App Store, croissance.",
      chapters: [
        { title: "Onboarding", line: "Du téléchargement à la première histoire en quelques gestes.", detail: "Un onboarding court qui cale le niveau de l'apprenant et le fait lire sa première histoire tout de suite." },
        { title: "Reading Center", line: "Des histoires pour apprendre les mots en contexte.", detail: "Des histoires adaptées au niveau de l'apprenant, pour retenir le vocabulaire en contexte plutôt que dans des listes." },
        { title: "Memorization Center", line: "La répétition espacée pour retenir les mots.", detail: "Les mots croisés pendant la lecture reviennent au bon moment, en répétition espacée, jusqu'à être retenus pour de bon." },
      ],
    },
    gnoCase: {
      headline: "Une app de paiement construite sur le protocole Circles : la monnaie nouvelle génération.",
      tags: ["Intégration de protocole (SDK Circles)", "Webhooks & données temps réel", "UI au pixel près", "Entretiens utilisateurs · PMF", "SvelteKit 2 · Svelte 5", "Fintech"],
      category: "Fintech · App mobile",
      year: "Année : 2026",
      role: "Rôle : ingénieure frontend & produit",
      roleText: "J'ai travaillé main dans la main avec le produit et l'ingénierie, du parcours au composant livré : SvelteKit 2, Svelte 5, le SDK Circles, et des webhooks pour que l'utilisateur voie son argent bouger en temps réel.",
      chapters: [
        { title: "Système d'invitation", line: "Une nouvelle façon d'inviter ses proches, de bout en bout.", detail: "Intégration front du nouveau mécanisme d'invitation : créer une invitation, la confirmer avec une passkey, partager le lien, suivre qui a rejoint. L'enjeu : plus de 3 000 utilisateurs actifs à migrer de l'ancien système d'invitation vers le nouveau." },
        { title: "Récompenses", line: "Des récompenses en gCRC, comme du cashback.", detail: "Intégration d'un nouveau protocole monétaire dans l'app : les utilisateurs gagnent des gCRC sur leur activité, sur le principe du cashback." },
        { title: "Conversion carte", line: "Plus d'utilisateurs détenteurs de carte.", detail: "En binôme avec le produit sur les composants clés qui transforment les utilisateurs de l'app en détenteurs de carte Visa, pour augmenter le taux de conversion." },
        { title: "Entretiens utilisateurs", line: "Appeler les utilisateurs pour comprendre qui ils sont.", detail: "Conduite d'entretiens utilisateurs par appel pour découvrir qui sont les utilisateurs de Gnosis App, pourquoi ils viennent et ce qui les freine. Les enseignements ont nourri directement les décisions produit, pour façonner le product-market fit." },
      ],
    },
    gnoFlow: "Le parcours d'invitation que j'ai construit",
    gnoLink: "Gnosis App ↗",
    veLab: "Ingénieure full-stack & blockchain · 2024–25",
    veText: "Interfaces pour 5M d'utilisateurs cumulés, backend sécurisé pour des paiements de subventions par étapes, 98 % de couverture de tests.",
    veLink: "VeBetterDAO ↗",
    veCase: {
      headline: "Une plateforme qui récompense les actions éco-responsables : chaque semaine, les utilisateurs votent pour les meilleures apps, qui reçoivent des fonds à redistribuer à leur communauté.",
      tags: ["Construire pour 5M d'utilisateurs", "Solidity", "98 % de couverture de tests", "React · TypeScript", "Blockchain · VeChain"],
      category: "Web3 · Plateforme de gouvernance",
      year: "Année : 2024–25",
      role: "Rôle : ingénieure full-stack & blockchain",
      roleText: "Développement full-stack dans une équipe de 6 : système d'endorsement, VePassport, wallet créateur, intégration Treasury, améliorations UX et qualité CI/CD.",
      chapters: [
        { title: "Onboarding Apps", line: "Permettre aux créateurs d'apps de rejoindre la marketplace.", detail: "Construction du parcours d'inscription pour les créateurs : ils remplissent un formulaire, obtiennent un pass numérique, et collectent des votes de la communauté pour débloquer le financement hebdomadaire, sans intervention d'un admin." },
        { title: "Distribution des récompenses", line: "Donner aux créateurs le contrôle de leurs fonds.", detail: "Chaque semaine, les apps reçoivent des B3TR et les répartissent entre un pool de récompenses et une trésorerie. Depuis un tableau de bord, les créateurs rechargent le pool, retirent des fonds ou mettent en pause.", link: [LINKS.vbdRewards, "Lire la doc ↗"] as [string, string] },
        { title: "Subventions par jalons", line: "Un backend sécurisé qui paie les développeurs étape par étape.", detail: "Conception du parcours de demande et de suivi des subventions, et d'un backend sécurisé qui automatise les versements échelonnés aux développeurs d'apps, une fois les jalons validés et les critères d'éligibilité remplis." },
        { title: "UX & Frontend", line: "Dark mode, compte à rebours et interface soignée.", detail: "Conception et livraison du dark mode, d'un compte à rebours pour les deadlines de vote, de messages d'erreur plus clairs et de composants rationalisés, le tout initié en autonomie pour améliorer l'expérience au quotidien." },
      ],
    },
    dusaLab: "Ingénieure full-stack & blockchain · 2023–24",
    dusaText: "Interfaces de trading et fonctionnalités d'engagement pour un exchange décentralisé, intégration DeFiLlama, documentation utilisateur.",
    dusaLink: "dusa.io ↗",
    dusaCase: {
      headline: "Un exchange décentralisé (AMM) sur la blockchain Massa, conçu pour rendre la DeFi plus accessible et sécurisée.",
      tags: ["Intégration de protocole (DeFiLlama)", "DeFi · AMM", "React · TypeScript", "Blockchain · Massa", "Docs avec Algolia"],
      category: "DeFi · App web",
      year: "Année : 2023–24",
      role: "Rôle : ingénieure full-stack & blockchain",
      roleText: "Développement full-stack : interfaces de trading, système de points avec intégration Discord, adaptateur DeFiLlama, documentation technique avec recherche Algolia.",
      chapters: [
        { title: "Interface de Trading", line: "Une nouvelle UI de liquidité avec charts et estimation d'APR.", detail: "Refonte de la page d'ajout de liquidité inspirée d'Osmosis : graphiques de prix interactifs (Recharts), APR estimé, ranges de prix ajustables et données de pool en temps réel, pour faciliter l'ajout de liquidité." },
        { title: "Points & Engagement", line: "Un système de fidélité reliant les rôles Discord aux récompenses on-chain.", detail: "Construction d'une page Points où les utilisateurs connectent leur wallet, lient leur compte Discord et signent une transaction pour vérifier leur identité. Les rôles Discord (ambassador, OG Duser…) se traduisent en points bonus, avec un leaderboard et des liens de parrainage." },
        { title: "Intégration DeFiLlama", line: "Publier les métriques de Dusa sur l'agrégateur DeFi de référence.", detail: "Écriture d'adaptateurs pour extraire la TVL et le volume de transactions du protocole Dusa et les pousser vers DeFiLlama, donnant aux traders et fournisseurs de liquidité la visibilité nécessaire pour leurs décisions." },
      ],
    },
    freeLab: "Freelance & hackathons · depuis 2021",
    freeTitle: "10+ apps en 48 h",
    freeText: "Blockchain, cryptographie et confidentialité. Primée à ETHDam, ETHBarcelona, ETHGlobal et WomenHack.",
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
