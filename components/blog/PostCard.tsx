import Image from "next/image";
import Link from "next/link";
import { CATEGORY_LABELS, type PostSummary } from "../../lib/posts";

export default function PostCard({ post, horizontal }: { post: PostSummary; horizontal?: boolean }) {
  return (
    <article className={`post-card ${horizontal ? "post-card--horizontal" : ""}`} data-category={post.category}>
      <div className="post-card-thumb">
        <div className="post-card-img-inner">
          <Image src={post.heroImage} alt={post.title} fill sizes="(max-width: 768px) 100vw, 50vw" />
        </div>
      </div>
      <div className="post-card-body">
        <span className={`post-category post-category--${post.category}`}>{CATEGORY_LABELS[post.category]}</span>
        <h3 className="post-card-title">{post.title}</h3>
        <p className="post-card-excerpt">{post.excerpt}</p>
        <div className="post-card-footer">
          <span>{post.dateLabel} · {post.readTime}</span>
          <Link href={`/blog/${post.slug}`} className="post-card-link">Ler artigo →</Link>
        </div>
      </div>
    </article>
  );
}
