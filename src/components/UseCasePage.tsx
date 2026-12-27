import type { ReactNode } from "react";
import { enCta, FreeTestPanel, idCta, PricePanel } from "./Sections";

type Props = {
  kicker: string;
  title: string;
  lead: string;
  lang?: "en" | "id";
  children: ReactNode;
};

export function UseCasePage({
  kicker,
  title,
  lead,
  lang = "en",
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
    </main>
  );
}
