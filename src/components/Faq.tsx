export type FaqItem = { q: string; a: string };

export const defaultFaq: FaqItem[] = [
  {
    q: "Is my file private?",
    a: "Yes. This is a demand test, so there is no upload yet. When the tool opens, your files will be used only to make your Markdown, and you can delete them after.",
  },
  {
    q: "Which languages do you support?",
    a: "Scanleaf reads scans in 50+ languages. Clear printed text works best. Tell us which languages you need and we will test them.",
  },
  {
    q: "What about handwritten text?",
    a: "Handwriting is hard for every tool. Clean printed text works best. We will test handwriting and tell you clearly what works before you pay.",
  },
  {
    q: "What does it cost?",
    a: "Founding offer: $6 for your first 500 pages if you reserve before launch. After launch, the normal price is $9 for 500 pages. Both are turned into finished Markdown files. Credits never expire. You pay only when the tool opens, not today.",
  },
  {
    q: "Will it work with Obsidian and AI tools?",
    a: "Yes. The output is plain Markdown with headings, lists and tables. Save it as a .md file in your vault, or paste it into any AI chat.",
  },
];

export function Faq({ items = defaultFaq }: { items?: FaqItem[] }) {
  return (
    <section className="section" id="faq" aria-labelledby="faq-title">
      <div className="wrap">
        <div className="section-head">
          <h2 id="faq-title">Questions and answers</h2>
          <p>Short answers. No fine print.</p>
        </div>
        <div className="faq">
          {items.map((item) => (
            <details key={item.q}>
              <summary>{item.q}</summary>
              <p>{item.a}</p>
            </details>
          ))}
        </div>
      </div>
    </section>
  );
}
