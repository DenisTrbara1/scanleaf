import type { Metadata } from "next";
import { UseCasePage } from "@/components/UseCasePage";

export const metadata: Metadata = {
  title: "Church talks, study notes and PDFs to Markdown",
  description:
    "Turn church talks, study guides and scanned handouts into clean Markdown you can search, quote and share.",
};

export default function ChurchNotesPage() {
  return (
    <UseCasePage
      kicker="For churches and study groups"
      title="Church talks, study notes and PDFs to Markdown"
      lead="Turn talks, study guides and PDF handouts into clean text you can search, quote and share."
    >
      <h2>Good notes should be easy to find again</h2>
      <p>
        Church talks arrive as PDFs, printed handouts and scanned study guides.
        Over the years they pile up in folders and drawers. When you need that
        one illustration or verse reference from two years ago, you have to
        open file after file. Many of those files are scans that no search tool
        can read.
      </p>
      <p>
        Scanleaf turns scanned talks, study notes and handouts into clean
        Markdown. Titles become headings. Scripture references stay whole.
        Outlines and question lists keep their order. Tables in a study handout
        come back as tables. You can paste a quote straight into your notes or
        an AI chat to prepare a lesson.
      </p>

      <h2>One vault for every talk</h2>
      <p>
        Keep your talks and notes in Obsidian. Link a sermon to related verses,
        or collect a series in one folder. Search across years in one step. The
        text is plain and portable, so it works on any computer and any editor.
        You can also print a clean copy for your team or share it with a small
        group in one message.
      </p>
      <p>
        It handles English and Indonesian pages, which helps if your church has
        materials in both languages.
      </p>

      <h2>Start with a talk you love</h2>
      <p>
        Reserve 500 pages now. Send that one talk you keep coming back to when
        the tool opens.
      </p>
    </UseCasePage>
  );
}
