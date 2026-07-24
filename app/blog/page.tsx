import type { Metadata } from "next";
import BlogHero from "../../components/blog/BlogHero";
import FeaturedPost from "../../components/blog/FeaturedPost";
import BlogExplorer from "../../components/blog/BlogExplorer";
import { getAllPostSummaries, getPopularPosts } from "../../lib/posts";

export const metadata: Metadata = {
  title: "Blog — Lavanderia 5 Estrelas",
  description: "Dicas, curiosidades e novidades sobre cuidados com roupas — Blog da Lavanderia 5 Estrelas.",
};

export default function BlogIndexPage() {
  const sorted = getAllPostSummaries().sort((a, b) => (a.date < b.date ? 1 : -1));
  const [featured, ...rest] = sorted;
  const popular = getPopularPosts(4);

  return (
    <>
      <BlogHero>
        <FeaturedPost post={featured} />
      </BlogHero>
      <section className="posts-section">
        <div className="container">
          <BlogExplorer posts={rest} popular={popular} />
        </div>
      </section>
    </>
  );
}
