import Link from "next/link";
import { Calendar, Clock } from "lucide-react";
import { CATEGORY_LABELS, type Post } from "../../lib/posts";
import PostShare from "./PostShare";

export default function PostHeader({ post }: { post: Post }) {
  return (
    <>
      <nav className="breadcrumb" aria-label="Breadcrumb">
        <ol className="breadcrumb-list">
          <li><Link href="/">Início</Link></li>
          <li className="breadcrumb-sep">›</li>
          <li><Link href="/blog">Blog</Link></li>
          <li className="breadcrumb-sep">›</li>
          <li aria-current="page">{post.title}</li>
        </ol>
      </nav>

      <header className="post-header">
        <div className="post-header-inner">
          <span className={`post-category post-category--${post.category}`}>{CATEGORY_LABELS[post.category]}</span>
          <h1 className="post-title">{post.title}</h1>
          <p className="post-subtitle">{post.subtitle}</p>
        </div>
        <div className="post-meta-bar">
          <div className="post-author">
            <div className="post-author-avatar">{post.author.initials}</div>
            <div>
              <div className="post-author-name">{post.author.name}</div>
              <div className="post-author-role">{post.author.role}</div>
            </div>
          </div>
          <span className="meta-sep">·</span>
          <span className="meta-item"><Calendar size={13} /> <strong>{post.dateLabel}</strong></span>
          <span className="meta-sep">·</span>
          <span className="meta-item"><Clock size={13} /> <strong>{post.readTime}</strong> de leitura</span>
          <PostShare title={post.title} />
        </div>
      </header>
    </>
  );
}
