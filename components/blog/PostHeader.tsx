import Link from "next/link";
import type { Post } from "../../lib/posts";
import PostShare from "./PostShare";

export default function PostHeader({ post }: { post: Post }) {
  return (
    <header className="post-header">
      <nav className="breadcrumb" aria-label="Você está em">
        <ol>
          <li><Link href="/">Início</Link></li>
          <li><Link href="/blog">Dicas</Link></li>
        </ol>
      </nav>
      <h1>{post.title}</h1>
      <p className="post-subtitle">{post.subtitle}</p>
      <div className="post-byline">
        <p>
          Por <strong>{post.author.name}</strong>
          <br />
          <span>
            {post.dateLabel}, {post.readTime} de leitura
          </span>
        </p>
        <PostShare title={post.title} />
      </div>
    </header>
  );
}
