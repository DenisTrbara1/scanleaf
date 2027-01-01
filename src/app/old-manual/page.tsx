import { UseCasePage } from "@/components/UseCasePage";
import { pageMetadata } from "@/lib/seo";

export const metadata = pageMetadata({
  title: "Old product and equipment manuals to Markdown",
  description:
    "Turn scanned equipment manuals, parts lists and spec tables into clean, searchable Markdown for Obsidian and AI.",
  path: "/old-manual",
});

export default function OldManualPage() {
  return (
    <UseCasePage
      kicker="For workshops, offices and archives"
      title="Old manuals, clean Markdown"
      lead="Give your workshop, office or archive the manual it deserves: searchable text instead of a blurry scan."
      related={[
        {
          href: "/make-pdf-searchable",
          title: "Make a scanned PDF searchable",
          text: "Find one value in a long manual fast.",
        },
        {
          href: "/scanned-pdf-to-markdown",
          title: "Scanned PDF to Markdown",
          text: "How a scan becomes a finished file.",
        },
        {
          href: "/pdf-to-obsidian",
          title: "PDF to Obsidian",
          text: "Link manuals to your project notes.",
        },
      ]}
    >
      <h2>When the paper is falling apart</h2>
      <p>
        Equipment manuals are thick, rare and often out of print. The only copy
        is a scan of a scan. You need one torque value, one wiring step or one
        safety rule, and you spend ten minutes scrolling a PDF that cannot be
        searched. Free converters make it worse. Tables lose their columns.
        Part numbers get split in half. Page numbers land in the middle of
        sentences.
      </p>
      <p>
        Scanleaf turns those pages into clean Markdown. Section titles become
        headings. Parts lists and spec tables stay as real tables. Numbered
        steps stay numbered. The result is plain text you can search, copy and
        edit in any editor.
      </p>

      <h2>Keep every machine in one vault</h2>
      <p>
        Put all your manuals in Obsidian and link them to your project notes.
        Ask an AI chat to find the maintenance interval or compare two models.
        It works on manuals in 50+ languages, including old printed books
        with yellowed pages and uneven margins.
      </p>

      <h2>Start with one machine</h2>
      <p>
        Pick the manual you open most. Reserve 500 pages now, and send those
        pages first when the tool opens. One good manual is enough to see the
        difference, and it takes only a few minutes. No special setup, no extra
        software, and no editing after the file arrives.
      </p>
    </UseCasePage>
  );
}
