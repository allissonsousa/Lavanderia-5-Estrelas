import type { ReactNode } from "react";

export default function BlogHero({ children }: { children?: ReactNode }) {
  return (
    <section className="blog-hero">
      <div className="container">
        <h1>Dicas para a roupa durar mais</h1>
        <p>O que aprendemos lavando todo dia: tecidos, manchas, etiquetas e rotina da casa.</p>
        {children}
      </div>
    </section>
  );
}
