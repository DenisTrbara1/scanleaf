import Link from "next/link";
import type { ReactNode } from "react";
import { enCta, FreeTestPanel, idCta, PricePanel } from "./Sections";

export type RelatedLink = {
  href: string;
  title: string;
  text: string;
};

type Props = {
  kicker: string;
  title: string;
  lead: string;
  lang?: "en" | "id";
  related?: RelatedLink[];
  children: ReactNode;
};

export function UseCasePage({
  kicker,
  title,
  lead,
  lang = "en",
  related = [],
  children,
}: Props) {
  const t = lang === "id" ? idCta : enCta;

  return (
    <main id="content">
      <section className="usecase-hero">
        <div className="wrap">
          <p className="eyebrow">{kicker}</p>
          <h1>{title}</h1>
          <p className="lead">{lead}</p>
        </div>
      </section>

      <section className="section">
        <div className="wrap">
          <div className="prose">{children}</div>
        </div>
      </section>

      <PricePanel t={t} />
      <FreeTestPanel t={t} />

      {related.length > 0 ? (
        <section className="section" aria-labelledby="related-title">
          <div className="wrap">
            <div className="section-head">
              <h2 id="related-title">More ways to use Scanleaf</h2>
            </div>
            <div className="usecases">
              {related.map((item) => (
                <Link className="usecase-card" href={item.href} key={item.href}>
                  <h3>{item.title}</h3>
                  <p>{item.text}</p>
                  <span className="arrow">Read more →</span>
                </Link>
              ))}
            </div>
          </div>
        </section>
      ) : null}
    </main>
  );
}
