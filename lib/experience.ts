export type DeepDive = {
  intro: string;
  sections: { title: string; items: string[] }[];
};

export type Experience = {
  company: string;
  role: string;
  period: string;
  status: "active" | "past";
  contract?: boolean;
  summary: string;
  highlights: string[];
  link?: string;
  live?: string;
  deepDive?: DeepDive;
};

export const experience: Experience[] = [
  {
    company: "Dama Health",
    role: "Tech Lead",
    period: "2024 - Present",
    status: "active",
    contract: true,
    summary: "London women\u2019s healthtech startup serving the US market. I\u2019m tech lead and main engineer on Dama Assist, an AI clinical decision-support copilot for clinicians treating menopause, hormone therapy and contraception. Part-time.",
    highlights: [
      "Took Dama through its SOC 2 Type 1 on Vanta as Policy Owner for the security programme",
      "Took over the Dama Assist codebase in March 2026, after a colleague built the first version. Tech lead and main engineer since.",
      "Built organisations, plan tiers and message credits, and ownership checks on file uploads",
      "Did the security hardening, and set up CI and releases",
      "Run an LLM-as-judge eval harness with a pass/fail safety gate on every model, prompt or library change",
      "HIPAA-aware design: PHI guardrails, tenant isolation checks, vendor security audit and a tested restore runbook",
      "Stack: Next.js on Vercel, Convex, Better Auth, Gemini on Vertex AI",
    ],
    link: "https://github.com/damahealth",
    live: "https://damaassist.com",
    deepDive: {
      intro:
        "I took over Dama Assist in March 2026 and have run engineering on it since. That covers the product itself, plus the security and compliance work a US healthcare product needs.",
      sections: [
        {
          title: "Dama Assist",
          items: [
            "Subscription AI co-pilot for US clinicians, positioned as non-device clinical decision support: clinical reasoning and education, never diagnosis or patient-specific advice",
            "Chat on Gemini (Vertex AI) with tool use over medication, supplement and guideline data, a Natural Cycles library for fertility-awareness questions, and PubMed literature search when a question asks for evidence",
            "Clinical tools: an MHT bioequivalence and absorption tool that compares estradiol exposure across formulations, a category-based MHT switcher, and a brand and dose Rx Checker",
            "Base and Pro tiers metered by messages (Stripe), Pro trials, NPI clinician verification against the CMS registry, and in-app announcements",
          ],
        },
        {
          title: "Quality & safety",
          items: [
            "Eval harness that runs fixed clinician question sets on every change, scored on accuracy, completeness, clinical usefulness and a pass/fail safety gate, three runs per question to absorb variance",
            "Evals compare Dama Assist against general-purpose models on contraindication traps, dosing, scope limits and jailbreak attempts",
            "PHI guardrails: upload consent, \u201cdo not upload PHI\u201d copy throughout, and no patient-identifying data sent to third-party services",
          ],
        },
        {
          title: "Compliance & security",
          items: [
            "SOC 2 Type 1 completed on Vanta, with me as Policy Owner for the security programme",
            "Wrote and own the data management, risk management, incident response, BC/DR and secure development policies",
            "Vendor security audit across 13 vendors, and a company risk register with AI-specific risks like clinical hallucination and prompt injection",
            "Quarterly data-restore runbook: first Convex restore test passed with 100% row-count fidelity, in ~30 minutes against a 4-hour RTO",
            "GDPR/CCPA planning for a UK company processing data in the US: cookie consent, privacy policy and Terms of Service",
          ],
        },
      ],
    },
  },
  {
    company: "PinTraveler",
    role: "Senior Full Stack Developer",
    period: "2025 - Present",
    status: "active",
    contract: true,
    summary: "Travel app. I work on analytics, the Firestore data and SEO.",
    highlights: [],
    link: "https://github.com/PinTraveler",
  },
  {
    company: "Where You At",
    role: "Head of Engineering",
    period: "Mar 2022 - 2024",
    status: "past",
    summary: "Led engineering for a nightlife safety startup using indoor positioning with Bluetooth beacons.",
    highlights: [
      "Scaled team from 2 to 8 members (iOS, Android, Web), acting as Scrum Master and Product Owner",
      "Architected core NestJS API, grew user base to 65,000 with 3,000 MAU across 17 UK venues",
      "Built GCP infrastructure with Docker, Cloud Build CI/CD, PostgreSQL with PostGIS",
      "Migrated Next.js 12 to 14 with App Router, significantly improving performance",
      "Won Geospatial Innovation Award from Ordnance Survey",
    ],
  },
  {
    company: "SailGP",
    role: "Senior Full-Stack Developer",
    period: "Dec 2021 - Oct 2022",
    status: "past",
    summary: "Part of the technical team for the global sailing championship, preparing infrastructure for each event.",
    highlights: [
      "Mastered Docker containerisation, improving deployment efficiency by 40%",
      "Created hybrid AWS/Oracle Cloud solution with 30% cost reduction and 99.99% uptime",
      "Led and technically managed external teams on specific projects",
      "Improved sprint management, increasing productivity by 15% and reducing overruns by 50%",
    ],
  },
  {
    company: "HALO Screening",
    role: "Front-End Developer",
    period: "May 2020 - Nov 2021",
    status: "past",
    summary: "COVID-19 testing provider building mobile apps and web consoles for PCR test management.",
    highlights: [
      "Created online webstore in one week, featured on government website, 1,000+ kits sold in 24 hours",
      "Contributed to £250,000+ in test kit sales through the platform",
      "Increased API response speed by 45% through Django backend optimisation",
      "Maintained 99.9% uptime on AWS infrastructure (EC2, S3)",
    ],
  },
  {
    company: "Omnis Interactive",
    role: "Front-End Developer",
    period: "Jun 2018 - Apr 2020",
    status: "past",
    summary: "AI chatbot startup serving businesses on Messenger to engage new markets.",
    highlights: [
      "Built Express.js API, upgraded from ES6 to TypeScript for scalability",
      "Created native mobile app for conversation monitoring (Angular 5, TypeScript)",
      "Built internal dashboard for API usage and error monitoring (React, Redux, Firebase)",
    ],
  },
];
