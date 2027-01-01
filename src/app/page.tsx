import type { Metadata } from "next";
import Link from "next/link";
import { BeforeAfter } from "@/components/BeforeAfter";
import { Faq } from "@/components/Faq";
import { enCta, FreeTestPanel, PricePanel } from "@/components/Sections";
import { pageMetadata } from "@/lib/seo";

export const metadata: Metadata = pageMetadata({
  title: "Scanleaf — Scanned PDFs and books to clean Markdown",
  description:
    "Scanned PDFs and books, in 50+ languages, to clean Markdown for Obsidian and AI.",
  path: "/",
  absoluteTitle: true,
});

const features = [
  {
    title: "Keeps headings and tables",
    text: "Chapters, lists and tables stay in order. You get a real structure, not a wall of text.",
    icon: (
      <svg
        width="24"
        height="24"
        viewBox="0 0 24 24"
        fill="none"
        stroke="currentColor"
        strokeWidth="2"
        strokeLinecap="round"
        strokeLinejoin="round"
        aria-hidden="true"
      >
        <path d="M5 6h14M5 11h14M5 16h14M5 20h14M9 6v14" />
      </svg>
    ),
  },
  {
    title: "Works on scans, in many languages",
    text: "Old copies, uneven margins and faded pages are normal here. We read scans in 50+ languages.",
    icon: (
      <svg
        width="24"
        height="24"
        viewBox="0 0 24 24"
        fill="none"
        stroke="currentColor"
        strokeWidth="2"
        strokeLinecap="round"
        strokeLinejoin="round"
        aria-hidden="true"
      >
        <circle cx="12" cy="12" r="9" />
        <path d="M3 12h18M12 3c2.6 2.5 4 5.5 4 9s-1.4 6.5-4 9c-2.6-2.5-4-5.5-4-9s1.4-6.5 4-9Z" />
      </svg>
    ),
  },
  {
    title: "Copies straight into your vault or AI chat",
    text: "The output is plain Markdown. Save it as a .md file, link it in Obsidian or paste it anywhere.",
    icon: (
      <svg
        width="24"
        height="24"
        viewBox="0 0 24 24"
        fill="none"
        stroke="currentColor"
        strokeWidth="2"
        strokeLinecap="round"
        strokeLinejoin="round"
        aria-hidden="true"
      >
        <rect x="8" y="8" width="12" height="12" rx="2" />
        <path d="M16 8V6a2 2 0 0 0-2-2H6a2 2 0 0 0-2 2v8a2 2 0 0 0 2 2h2" />
      </svg>
    ),
  },
];

const useCases = [
  {
    href: "/thesis-scan",
    title: "Scanned thesis and papers",
    text: "Make old research searchable, linkable and easy to quote again.",
  },
  {
    href: "/old-manual",
    title: "Old manuals",
    text: "Equipment and product manuals as clean text you can search in seconds.",
  },
  {
    href: "/recipe-book",
    title: "Family recipe books",
    text: "Save the cookbook pages that matter before the paper gives up.",
  },
  {
    href: "/key-notes",
    title: "Keynotes and talks",
    text: "Keynote slides, talk handouts and speaker notes in one searchable place.",
  },
  {
    href: "/multilanguage-documents",
    title: "Multilanguage documents",
    tag: "50+ languages",
    text: "English, German, Japanese, Hindi, Indonesian, French, Italian, Spanish, Portuguese, Russian, Mandarin and more.",
  },
];

export default function HomePage() {
  return (
    <main id="content">
      <section className="hero">
        <div className="wrap">
          <p className="eyebrow">Early access</p>
          <h1>
            Scanned PDFs and books, in 50+ languages, to{" "}
            <span className="accent">clean Markdown</span> for Obsidian and AI.
          </h1>
          <p className="lead">
            Send in a scan. Get a tidy file you can paste into Obsidian or an AI
            chat. No settings to learn.
          </p>
        </div>
      </section>

      <BeforeAfter />

      <section className="section" aria-labelledby="features-title">
        <div className="wrap">
          <div className="section-head">
            <h2 id="features-title">A finished file, not a puzzle</h2>
            <p>Three things matter most. We focus on them.</p>
          </div>
          <div className="features">
            {features.map((feature) => (
              <article className="feature" key={feature.title}>
                <span className="feature-icon">{feature.icon}</span>
                <h3>{feature.title}</h3>
                <p>{feature.text}</p>
              </article>
            ))}
          </div>
        </div>
      </section>

      <PricePanel t={enCta} />
      <FreeTestPanel t={enCta} />
      <Faq />

      <section className="section" aria-labelledby="usecases-title">
        <div className="wrap">
          <div className="section-head">
            <h2 id="usecases-title">Find your use case</h2>
            <p>Pick the shelf that looks like yours.</p>
          </div>
          <div className="usecases">
            {useCases.map((item) => (
              <Link className="usecase-card" href={item.href} key={item.href}>
                {item.tag ? <span className="tag">{item.tag}</span> : null}
                <h3>{item.title}</h3>
                <p>{item.text}</p>
                <span className="arrow">Read more →</span>
              </Link>
            ))}
          </div>
        </div>
      </section>
    </main>
  );
}
