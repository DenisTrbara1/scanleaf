import Link from "next/link";
import { CONTACT_EMAIL } from "@/lib/contact";

const useCases = [
  { href: "/scanned-pdf-to-markdown", label: "Scanned PDF to Markdown" },
  { href: "/pdf-to-obsidian", label: "PDF to Obsidian" },
  { href: "/make-pdf-searchable", label: "Make a PDF searchable" },
  { href: "/thesis-scan", label: "Scanned thesis and papers" },
  { href: "/old-manual", label: "Old manuals" },
  { href: "/recipe-book", label: "Family recipe books" },
  { href: "/key-notes", label: "Keynotes and talks" },
  { href: "/multilanguage-documents", label: "Multilanguage documents" },
];

export function Footer() {
  return (
    <footer className="site-footer">
      <div className="wrap">
        <div className="footer-grid">
          <div className="footer-brand">
            <p className="brand">
              <span className="brand-mark" aria-hidden="true">
                M
              </span>
              Scanleaf
            </p>
            <p>
              Scanned PDFs and books, in 50+ languages, to clean Markdown for
              Obsidian and AI.
            </p>
          </div>
          <div className="footer-col">
            <h2>Use cases</h2>
            <ul>
              {useCases.map((item) => (
                <li key={item.href}>
                  <Link href={item.href}>{item.label}</Link>
                </li>
              ))}
            </ul>
          </div>
          <div className="footer-col">
            <h2>Contact</h2>
            <ul>
              <li>
                <a href={`mailto:${CONTACT_EMAIL}`}>{CONTACT_EMAIL}</a>
              </li>
              <li>
                <Link href="/#pricing">Reserve 500 pages</Link>
              </li>
              <li>
                <Link href="/#faq">Questions</Link>
              </li>
            </ul>
          </div>
        </div>
        <div className="footer-bottom">
          <p>© 2027 Scanleaf · Early access demand test</p>
          <p>No cookies. No tracking. No payment taken yet.</p>
        </div>
      </div>
    </footer>
  );
}
