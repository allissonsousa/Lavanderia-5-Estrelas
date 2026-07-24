import type { ReactNode } from "react";

export default function BlogHero({ children }: { children?: ReactNode }) {
  return (
    <section className="page-hero">
      <div className="container">
        <div className="page-hero-inner">
          <span className="page-hero-label">Conteúdo &amp; Dicas</span>
          <h1 className="page-hero-title">
            O blog de quem
            <br />
            cuida das suas <em>roupas</em>
          </h1>
          <p className="page-hero-desc">
            Dicas de cuidados, curiosidades sobre tecidos e novidades da Lavanderia 5 Estrelas. Conteúdo prático para
            o seu dia a dia.
          </p>
        </div>
        {children}
      </div>
    </section>
  );
}
