import { UseCasePage } from "@/components/UseCasePage";
import { pageMetadata } from "@/lib/seo";

export const metadata = pageMetadata({
  title: "Family recipe books and cookbooks to Markdown",
  description:
    "Turn scanned recipe books and family cookbooks into clean Markdown you can search, share and cook from.",
  path: "/recipe-book",
});

export default function RecipeBookPage() {
  return (
    <UseCasePage
      kicker="For families and home cooks"
      title="Family recipe books and cookbooks to Markdown"
      lead="Keep Grandma's cookbook readable forever, in a file you can search, share and cook from."
      related={[
        {
          href: "/scanned-pdf-to-markdown",
          title: "Scanned PDF to Markdown",
          text: "How a scan becomes a finished file.",
        },
        {
          href: "/pdf-to-obsidian",
          title: "PDF to Obsidian",
          text: "Keep every recipe in one vault.",
        },
        {
          href: "/multilanguage-documents",
          title: "Multilanguage documents",
          text: "Recipes from every side of the family.",
        },
      ]}
    >
      <h2>Recipes should not be trapped in a scan</h2>
      <p>
        Family recipe books are often a mix of typed pages, printed community
        cookbooks and photocopies passed between relatives. The pages fade. The
        binding breaks. A scan saves the look, but you cannot search it for
        &ldquo;cinnamon&rdquo; or send one recipe to your sister as plain text.
      </p>
      <p>
        Scanleaf turns those scanned pages into clean Markdown. Recipe names
        become headings. Ingredients become tidy lists. Steps stay in order.
        Small tables for measurements or oven times come back as tables. Paste
        the file into Obsidian, print it, or keep it in a shared folder the
        whole family can read.
      </p>

      <h2>Cook with it, share it, ask AI about it</h2>
      <p>
        Once your recipes are text, you can scale a dish for a party, make a
        shopping list or ask an AI tool to suggest a swap for an ingredient you
        do not have. You can also link each recipe to notes about who made it
        and when.
      </p>
      <p>
        This works best on typed or clearly printed pages. Handwritten cards
        are hard for every tool today. We plan to test them and will tell you
        honestly what works. Start with the printed pages first.
      </p>

      <h2>Save the recipes you love</h2>
      <p>
        Reserve 500 pages now. When the tool opens, send the pages you cannot
        bear to lose.
      </p>
    </UseCasePage>
  );
}
