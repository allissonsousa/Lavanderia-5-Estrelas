import Image from "next/image";
import Link from "next/link";
import { Sparkles, BookOpen } from "lucide-react";
import type { PostSummary, TocSection } from "../../lib/posts";
import Toc from "./Toc";

export default function PostSidebar({ toc, related }: { toc: TocSection[]; related: PostSummary[] }) {
  return (
    <aside className="post-sidebar" aria-label="Índice e posts relacionados">
      <Toc sections={toc} />

      <div className="sidebar-cta">
        <div className="icon">
          <Sparkles size={36} />
        </div>
        <h4>Experimente o nosso serviço</h4>
        <p>Coleta e entrega em domicílio. Primeiro pedido com 20% de desconto para novos clientes.</p>
        <Link href="/#contato" className="sidebar-cta-btn">Solicitar orçamento →</Link>
      </div>

      <div className="related-widget">
        <div className="related-widget-header">
          <BookOpen size={14} /> Artigos relacionados
        </div>
        <div className="related-list">
          {related.map((post) => (
            <Link href={`/blog/${post.slug}`} className="related-item" key={post.slug}>
              <div className="related-thumb">
                <Image src={post.heroImage} alt={post.title} fill sizes="56px" />
              </div>
              <div>
                <div className="related-title">{post.title}</div>
                <div className="related-date">{post.dateLabel} · {post.readTime}</div>
              </div>
            </Link>
          ))}
        </div>
      </div>
    </aside>
  );
}
