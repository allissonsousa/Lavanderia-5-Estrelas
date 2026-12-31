import type { Metadata } from "next";
import BlogHero from "../../components/blog/BlogHero";
import FeaturedPost from "../../components/blog/FeaturedPost";
import BlogExplorer from "../../components/blog/BlogExplorer";
import FirstOrder from "../../components/home/FirstOrder";
import { getAllPostSummaries } from "../../lib/posts";

export const metadata: Metadata = {
  title: "Dicas de cuidado com as roupas | Lavanderia 5 Estrelas",
  description: "Dicas práticas sobre lavagem, tecidos, manchas e etiquetas, da equipe da Lavanderia 5 Estrelas.",
};

export default function BlogIndexPage() {
  const sorted = getAllPostSummaries().sort((a, b) => (a.date < b.date ? 1 : -1));
  const [featured, ...rest] = sorted;

  return (
    <>
      <BlogHero>
        <FeaturedPost post={featured} />
      </BlogHero>
      <section className="section blog-list" aria-label="Todos os artigos">
        <div className="container">
          <BlogExplorer posts={rest} />
        </div>
      </section>
      <FirstOrder />
    </>
  );
}
