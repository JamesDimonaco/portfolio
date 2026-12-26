import type { Metadata } from "next";
import Link from "next/link";
import { experience } from "@/lib/experience";
import { projects } from "@/lib/projects";

const title = "CV | James Dimonaco";
const description =
  "CV of James Dimonaco, a UK contract developer. Web and AI products for startups and small businesses, with security review as an add-on.";

export const metadata: Metadata = {
  title,
  description,
  alternates: { canonical: "/cv" },
  // Setting these drops the inherited share image, so name it again
  openGraph: { type: "website", locale: "en_GB", siteName: "James Dimonaco", title, description, images: "/opengraph-image" },
  twitter: { card: "summary_large_image", creator: "@jamesdimonaco", title, description, images: "/opengraph-image" },
};

const skills = [
  { label: "Languages and frameworks", items: "TypeScript, React, Next.js, Node.js, NestJS, React Native (Expo), Python" },
  { label: "AI", items: "Gemini on Vertex AI, Claude API, tool use, LLM-as-judge evals" },
  { label: "Data", items: "Convex, PostgreSQL (PostGIS), Firebase, BigQuery" },
  { label: "Cloud and DevOps", items: "AWS, GCP, Vercel, Docker, Kubernetes, CI/CD, Linux" },
  { label: "Also", items: "Stripe billing, Playwright, PostHog, security compliance (Vanta)" },
];

const ownProductTitles = ["PageAlert", "Who Was When", "TaxonSync"];
const ownProducts = ownProductTitles.flatMap((title) => projects.filter((p) => p.title === title));

const education = [
  "Caltech, DevOps Post Graduate Program, 2024",
  "Simplilearn, Kubernetes, Docker and Agile Scrum Foundation, 2024",
  "Coleg y Cymoedd, BTEC Level 3 Computing, Triple Distinction*, 2016 to 2018",
];

const muted = "text-muted-foreground print:text-neutral-700";
const link = "underline underline-offset-4 hover:text-primary";

function Section({ title, children }: { title: string; children: React.ReactNode }) {
  return (
    <section className="space-y-4">
      <h2 className="border-b border-border pb-1 print:border-neutral-300 text-lg font-semibold tracking-tight">{title}</h2>
      {children}
    </section>
  );
}

export default function CvPage() {
  return (
    <main id="cv" className="mx-auto max-w-3xl space-y-8 px-4 py-10 text-sm sm:px-6 sm:py-16 print:max-w-none print:p-0 print:text-black">
      <Link href="/" className={`${muted} ${link} print:hidden`}>
        Back to the site
      </Link>

      <header className="space-y-2">
        <h1 className="text-3xl font-bold tracking-tight">James Dimonaco</h1>
        <p className="text-base">Contract developer. I build and fix web and AI products.</p>
        <p className={muted}>
          Part-time remote contracts with UK, EU and US clients, through J M Dimonaco LTD.
        </p>
        <p className={muted}>
          <a href="mailto:james@dimonaco.co.uk" className={link}>james@dimonaco.co.uk</a>
          {" · "}
          <a href="https://james.dimonaco.co.uk" className={link}>james.dimonaco.co.uk</a>
          {" · "}
          <a href="https://github.com/JamesDimonaco" className={link}>github.com/JamesDimonaco</a>
          {" · "}
          <a href="https://linkedin.com/in/james-dimonaco-436901160" className={link}>LinkedIn</a>
        </p>
      </header>

      <Section title="Profile">
        <p className="max-w-prose">
          UK developer with 8 years of experience, mostly in startups. I build and run whole
          products in TypeScript, React, Next.js and Node. Right now I&apos;m tech lead and main
          engineer on Dama Assist, a paid AI product for US clinicians. Before that I was Head of
          Engineering at Where You At, where I grew the team from 2 to 8.
        </p>
        <p className="max-w-prose">
          Security is a growing part of my work. I review AI features for prompt injection, data
          leaks and missing access checks, and I help teams get ready for SOC 2-style reviews.
        </p>
      </Section>

      <Section title="Technical skills">
        <ul className="space-y-1">
          {skills.map((s) => (
            <li key={s.label}>
              <span className="font-medium">{s.label}:</span> <span className={muted}>{s.items}</span>
            </li>
          ))}
        </ul>
      </Section>

      <Section title="Experience">
        {experience.map((exp) => (
          <div key={exp.company} className="space-y-1.5 break-inside-avoid">
            <h3 className="text-base font-medium">
              {exp.company}, {exp.role}
              {exp.contract && " (contract)"}
            </h3>
            <p className={muted}>{exp.period}</p>
            <p className="max-w-prose">{exp.summary}</p>
            {exp.highlights.length > 0 && (
              <ul className={`max-w-prose list-disc space-y-1 pl-5 ${muted}`}>
                {exp.highlights.map((h) => (
                  <li key={h}>{h}</li>
                ))}
              </ul>
            )}
          </div>
        ))}
      </Section>

      <Section title="Own products">
        {ownProducts.map((p) => (
          <div key={p.title} className="space-y-1 break-inside-avoid">
            <h3 className="text-base font-medium">
              {p.title}
              {p.live && (
                <>
                  {", "}
                  <a href={p.live} className={`font-normal ${link}`}>{new URL(p.live).hostname}</a>
                </>
              )}
            </h3>
            <p className={`max-w-prose ${muted}`}>{p.description}</p>
          </div>
        ))}
      </Section>

      <Section title="Education and training">
        <ul className={`list-disc space-y-1 pl-5 ${muted}`}>
          {education.map((e) => (
            <li key={e}>{e}</li>
          ))}
        </ul>
      </Section>
    </main>
  );
}
