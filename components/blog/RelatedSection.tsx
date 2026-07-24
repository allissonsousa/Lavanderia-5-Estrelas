import Image from "next/image";
import Link from "next/link";
import { CATEGORY_LABELS, type PostSummary } from "../../lib/posts";

export default function RelatedSection({ related }: { related: PostSummary[] }) {
  return (
    <section className="related-section">
      <div className="container">
        <h2 className="related-section-title">Continue lendo</h2>
        <div className="related-grid">
          {related.map((post) => (
            <Link href={`/blog/${post.slug}`} className="related-card" key={post.slug}>
              <div className="related-card-thumb">
                <Image src={post.heroImage} alt={post.title} fill sizes="(max-width: 768px) 100vw, 33vw" />
              </div>
              <div className="related-card-body">
                <span className="post-cat-pill">{CATEGORY_LABELS[post.category]}</span>
                <h3 className="related-card-title">{post.title}</h3>
                <div className="related-card-meta">{post.dateLabel} · {post.readTime} de leitura</div>
              </div>
            </Link>
          ))}
        </div>
      </div>
    </section>
  );
}
