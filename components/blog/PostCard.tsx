import Image from "next/image";
import Link from "next/link";
import { CATEGORY_LABELS, type PostSummary } from "../../lib/posts";

export default function PostCard({ post }: { post: PostSummary }) {
  return (
    <article className="post-card">
      <div className="post-card-thumb">
        <Image src={post.heroImage} alt="" fill sizes="(max-width: 700px) 100vw, 380px" />
      </div>
      <p className="post-meta">
        {CATEGORY_LABELS[post.category]}, {post.readTime} de leitura
      </p>
      <h3>
        <Link href={`/blog/${post.slug}`}>{post.title}</Link>
      </h3>
      <p className="post-card-excerpt">{post.excerpt}</p>
    </article>
  );
}
