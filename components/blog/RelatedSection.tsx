import type { PostSummary } from "../../lib/posts";
import PostCard from "./PostCard";

export default function RelatedSection({ related }: { related: PostSummary[] }) {
  return (
    <section className="section section--blue" aria-labelledby="related-title">
      <div className="container">
        <h2 className="section-title" id="related-title">Continue lendo</h2>
        <div className="posts-grid">
          {related.map((post) => (
            <PostCard post={post} key={post.slug} />
          ))}
        </div>
      </div>
    </section>
  );
}
