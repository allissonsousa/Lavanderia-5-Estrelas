import Image from "next/image";
import Link from "next/link";
import { CATEGORY_LABELS, type PostSummary } from "../../lib/posts";

export default function FeaturedPost({ post }: { post: PostSummary }) {
  return (
    <article className="featured-post">
      <div className="featured-post-img">
        <Image src={post.heroImage} alt="" fill sizes="(max-width: 900px) 100vw, 660px" priority />
      </div>
      <div className="featured-post-body">
        <p className="post-meta">
          {CATEGORY_LABELS[post.category]}, {post.readTime} de leitura
        </p>
        <h2>
          <Link href={`/blog/${post.slug}`}>{post.title}</Link>
        </h2>
        <p>{post.excerpt}</p>
      </div>
    </article>
  );
}
