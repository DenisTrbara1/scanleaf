import { UseCasePage } from "@/components/UseCasePage";
import { pageMetadata } from "@/lib/seo";

export const metadata = pageMetadata({
  title: "Keynotes, talks and PDFs to Markdown",
  description:
    "Turn conference keynotes, talk handouts and scanned speaker notes into clean Markdown you can search, quote and share.",
  path: "/key-notes",
});

export default function KeyNotesPage() {
  return (
    <UseCasePage
      kicker="For speakers and event teams"
      title="Keynotes, talks and PDFs to Markdown"
      lead="Turn keynote slides, talk handouts and scanned speaker notes into clean text you can search, quote and share."
      related={[
        {
          href: "/pdf-to-obsidian",
          title: "PDF to Obsidian",
          text: "Keep your talks and notes in one vault.",
        },
        {
          href: "/make-pdf-searchable",
          title: "Make a scanned PDF searchable",
          text: "Find a quote from an old handout.",
        },
        {
          href: "/scanned-pdf-to-markdown",
          title: "Scanned PDF to Markdown",
          text: "How a scan becomes a finished file.",
        },
      ]}
    >
      <h2>Good talks should be easy to find again</h2>
      <p>
        Keynotes and conference talks arrive as PDFs, printed handouts and
        scanned speaker notes. Over the years they pile up in folders and
        drawers. When you need that one quote or slide reference from two years
        ago, you have to open file after file. Many of those files are scans
        that no search tool can read.
      </p>
      <p>
        Scanleaf turns scanned talks, notes and handouts into clean Markdown.
        Titles become headings. Speaker names and session details stay whole.
        Outlines and question lists keep their order. Tables in a handout come
        back as tables. You can paste a quote straight into your notes or an AI
        chat to prepare your next talk.
      </p>

      <h2>One vault for every talk</h2>
      <p>
        Keep your talks and notes in Obsidian. Link a keynote to related
        slides, or collect a series in one folder. Search across years in one
        step. The text is plain and portable, so it works on any computer and
        any editor. You can also print a clean copy for your team or share it
        with your audience in one message.
      </p>
      <p>
        It handles talks and handouts in 50+ languages, which helps if your event
        has speakers from different places.
      </p>

      <h2>Start with a talk you love</h2>
      <p>
        Reserve 500 pages now. Send that one talk you keep coming back to when
        the tool opens.
      </p>
    </UseCasePage>
  );
}
