export type Project = {
  title: string;
  /** GitHub repo as owner/name — used to fetch the latest commit */
  repo: string;
  /** Private repos get no Code link (visitors would 404) */
  isPrivate?: boolean;
  /** Shown in the Research section instead of the Projects grid */
  research?: boolean;
  /** Has a scroll demo in components/project-demos.tsx, so small screens skip the card */
  demo?: boolean;
  /** No longer running: listed by name under the Projects grid, code link only */
  archived?: boolean;
  description: string;
  tech: string[];
  github?: string;
  live?: string;
};

export const projects: Project[] = [
  {
    title: "Who Was When",
    repo: "JamesDimonaco/meanwhile",
    description:
      "\"What else was happening in the world at the same time?\" Pick a culture or photograph a museum placard in any language and see who else was around: a world timeline, territory maps, wars and country pages. English, Spanish and Chinese. Open source.",
    tech: ["TypeScript", "Next.js", "next-intl", "D3", "Claude AI"],
    github: "https://github.com/JamesDimonaco/meanwhile",
    live: "https://whowaswhen.com",
  },
  {
    title: "MyEtAl",
    repo: "JamesDimonaco/myetal",
    research: true,
    description:
      "Share your research with a QR code. Researchers curate collections of papers, repos, and links, then generate a scannable QR for posters, slides, or CVs. ORCID sign-in auto-drafts your publications; public discovery search surfaces published collections. Web + iOS + Android.",
    tech: ["TypeScript", "Next.js", "Expo", "FastAPI", "PostgreSQL", "Docker"],
    github: "https://github.com/JamesDimonaco/myetal",
    live: "https://myetal.app",
  },
  {
    title: "Research Homepage",
    repo: "JamesDimonaco/research-homepage",
    research: true,
    description:
      "Concierge site builder for researchers and labs — one app per researcher in a Turborepo, Sanity CMS, and an ORCID importer that pulls your publications from OpenAlex and drafts them automatically.",
    tech: ["TypeScript", "Next.js", "Turborepo", "Sanity"],
    github: "https://github.com/jamesdimonaco/research-homepage",
    live: "https://nicholas.dimonaco.co.uk/",
  },
  {
    title: "TaxonSync",
    repo: "JamesDimonaco/taxon-sync",
    demo: true,
    isPrivate: true,
    research: true,
    description:
      "Reconciles bacterial taxonomy across NCBI, GTDB, SILVA, Greengenes2 and eHOMD. Look up one taxon side by side, or paste a list of names, taxids or QIIME2 lineages and get a cross-database table back. Built only from the official release files, with a public JSON API and a Python client.",
    tech: ["TypeScript", "Next.js", "Python"],
    live: "https://www.taxonsync.org",
  },
  {
    title: "Magpie",
    repo: "JamesDimonaco/magpie",
    isPrivate: true,
    description:
      "Receipt + compliance wrangler for UK limited companies. A payment leaves the bank, Magpie finds the receipt email, one keypress confirms it, and the document is vaulted to your own storage — while Companies House and HMRC deadlines are watched so nothing is filed late.",
    tech: ["TypeScript", "Next.js", "Convex", "Gmail API", "Monzo API"],
  },
  {
    title: "Kith",
    repo: "JamesDimonaco/kith",
    isPrivate: true,
    description:
      "A living family tree for my own family — an interactive graph you can pan and explore, with real-time collaboration so relatives can fill in their own branches. Invite-only by design.",
    tech: ["TypeScript", "Next.js", "Convex", "React Flow"],
  },
  {
    title: "PageAlert",
    repo: "JamesDimonaco/PageAlert",
    demo: true,
    description:
      "AI-powered website monitoring. Paste a URL, describe what you're looking for in plain English, and get notified when it appears. Open source.",
    tech: ["TypeScript", "Next.js", "Convex", "Playwright", "Claude AI"],
    github: "https://github.com/JamesDimonaco/PageAlert",
    live: "https://pagealert.io",
  },
  {
    title: "Can You See Apophis?",
    repo: "JamesDimonaco/canyouseeapophis",
    isPrivate: true,
    description:
      "Type in your town and see if, when and where to look for asteroid Apophis on Friday 13 April 2029. It has a live 3D tracker too.",
    tech: ["TypeScript", "Next.js", "Three.js"],
    live: "https://canyouseeapophis.com",
  },
  {
    title: "Trek Together",
    repo: "JamesDimonaco/trek-together",
    archived: true,
    description:
      "Find trekking buddies in any city. Anonymous per-city group chats, trail reports and trek requests, with DMs and profiles once you sign up.",
    tech: ["TypeScript", "Next.js", "Convex", "Clerk", "Google Maps"],
    github: "https://github.com/JamesDimonaco/trek-together",
  },
  {
    title: "Timezone Map",
    repo: "JamesDimonaco/timezone-map",
    description:
      "An interactive world timezone map with 60+ cities, live time zones, and real-time user presence.",
    tech: ["TypeScript", "Next.js", "MapLibre", "Convex"],
    github: "https://github.com/JamesDimonaco/timezone-map",
    live: "https://timezones.live/",
  },
  {
    title: "Composure",
    repo: "JamesDimonaco/composure",
    description:
      "A TUI dashboard to audit, optimize, and visualize Docker-Compose stacks in real-time.",
    tech: ["Python", "Docker"],
    github: "https://github.com/JamesDimonaco/composure",
    live: "https://pypi.org/project/composure/",
  },
  {
    title: "LexiKey",
    repo: "JamesDimonaco/LexiKey",
    demo: true,
    description:
      "Typing practice for dyslexic learners, built around spelling patterns. I'm dyslexic myself, and I'm partly building it so I can type faster.",
    tech: ["TypeScript", "Next.js", "Convex", "Clerk"],
    github: "https://github.com/JamesDimonaco/LexiKey",
    live: "https://www.lexikey.org/",
  },
  {
    title: "Travel Kitchen",
    repo: "JamesDimonaco/travel-kitchen",
    archived: true,
    description:
      "A travel-focused culinary app for discovering recipes on the go.",
    tech: ["TypeScript", "React"],
    github: "https://github.com/jamesdimonaco/travel-kitchen",
  },
];
