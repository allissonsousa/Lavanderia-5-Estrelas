import Image from "next/image";
import Link from "next/link";
import { Pin, Clock } from "lucide-react";
import { CATEGORY_LABELS, type PostSummary } from "../../lib/posts";
import Reveal from "../layout/Reveal";

export default function FeaturedPost({ post }: { post: PostSummary }) {
  return (
    <Reveal className="featured-post">
      <Link href={`/blog/${post.slug}`} style={{ display: "contents" }}>
        <div className="featured-post-img">
          <Image src={post.heroImage} alt={post.title} fill sizes="(max-width: 1024px) 100vw, 60vw" priority />
        </div>
        <div className="featured-post-body">
          <span className="featured-label"><Pin size={14} /> Post em destaque</span>
          <span className={`post-category post-category--${post.category}`}>{CATEGORY_LABELS[post.category]}</span>
          <h2 className="featured-post-title">{post.title}</h2>
          <p className="featured-post-excerpt">{post.excerpt}</p>
          <div className="post-meta">
            <div className="post-meta-author">
              <div className="post-meta-avatar">{post.author.initials}</div>
              <span className="post-meta-name">{post.author.name}</span>
            </div>
            <span>{post.dateLabel}</span>
            <span className="read-time"><Clock size={14} /> {post.readTime} de leitura</span>
          </div>
        </div>
      </Link>
    </Reveal>
  );
}
