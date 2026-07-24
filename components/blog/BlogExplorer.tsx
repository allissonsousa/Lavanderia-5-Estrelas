"use client";

import { useMemo, useState } from "react";
import Link from "next/link";
import { Search, Folder, Flame, Mail, Lightbulb, Droplet, Sparkles, Leaf } from "lucide-react";
import { CATEGORY_LABELS, type PostSummary, type PostCategory } from "../../lib/posts";
import PostCard from "./PostCard";

type Category = "todos" | PostCategory;

const CATEGORY_ICONS: Record<PostCategory, typeof Lightbulb> = {
  dicas: Lightbulb,
  cuidados: Droplet,
  novidades: Sparkles,
  sustentabilidade: Leaf,
};

const FILTERS: Category[] = ["todos", "dicas", "cuidados", "novidades", "sustentabilidade"];

export default function BlogExplorer({ posts, popular }: { posts: PostSummary[]; popular: PostSummary[] }) {
  const [category, setCategory] = useState<Category>("todos");
  const [query, setQuery] = useState("");

  const counts = useMemo(() => {
    const result: Record<Category, number> = { todos: posts.length, dicas: 0, cuidados: 0, novidades: 0, sustentabilidade: 0 };
    posts.forEach((post) => {
      result[post.category] += 1;
    });
    return result;
  }, [posts]);

  const filtered = useMemo(() => {
    const q = query.trim().toLowerCase();
    return posts.filter((post) => {
      const matchesCategory = category === "todos" || post.category === category;
      const matchesQuery = !q || `${post.title} ${post.excerpt}`.toLowerCase().includes(q);
      return matchesCategory && matchesQuery;
    });
  }, [posts, category, query]);

  return (
    <>
    <div className="posts-layout">
      <div>
        <div className="filters-bar">
          {FILTERS.map((filter) => {
            const Icon = filter === "todos" ? null : CATEGORY_ICONS[filter];
            return (
              <button
                key={filter}
                className={`filter-btn ${category === filter ? "active" : ""}`}
                onClick={() => setCategory(filter)}
              >
                {Icon && <Icon size={14} />} {filter === "todos" ? "Todos" : CATEGORY_LABELS[filter]}
              </button>
            );
          })}
          <div className="filters-right">
            <div className="search-wrap">
              <Search size={16} />
              <input
                type="text"
                placeholder="Buscar artigos..."
                value={query}
                onChange={(e) => setQuery(e.target.value)}
              />
            </div>
          </div>
        </div>

        <div className="posts-grid">
          {filtered.map((post, i) => (
            <PostCard post={post} horizontal={i >= 4} key={post.slug} />
          ))}
        </div>
      </div>

      <aside className="sidebar">
        <div className="sidebar-widget">
          <div className="sidebar-widget-header"><Folder size={14} /> Categorias</div>
          <div className="sidebar-widget-body">
            <div className="category-list">
              {FILTERS.map((filter) => {
                const Icon = filter === "todos" ? Folder : CATEGORY_ICONS[filter];
                return (
                  <div
                    key={filter}
                    className={`category-item ${category === filter ? "active" : ""}`}
                    onClick={() => setCategory(filter)}
                  >
                    <span><Icon size={14} /> {filter === "todos" ? "Todos os artigos" : CATEGORY_LABELS[filter]}</span>
                    <span className="category-count">{counts[filter]}</span>
                  </div>
                );
              })}
            </div>
          </div>
        </div>

        <div className="sidebar-widget">
          <div className="sidebar-widget-header"><Flame size={14} /> Mais lidos</div>
          <div className="sidebar-widget-body">
            <div className="popular-list">
              {popular.map((post, i) => (
                <Link href={`/blog/${post.slug}`} className="popular-item" key={post.slug}>
                  <span className="popular-num">{String(i + 1).padStart(2, "0")}</span>
                  <div>
                    <div className="popular-title">{post.title}</div>
                    <div className="popular-date">{post.dateLabel}</div>
                  </div>
                </Link>
              ))}
            </div>
          </div>
        </div>

        <div className="newsletter-widget">
          <h4><Mail size={18} /> Receba nossas dicas</h4>
          <p>Novos artigos toda semana direto no seu e-mail. Sem spam, só conteúdo útil.</p>
          <input className="newsletter-input" type="email" placeholder="seu@email.com" />
          <button className="newsletter-btn">Quero receber!</button>
        </div>
      </aside>
    </div>

    <div className="blog-cta-strip">
      <div>
        <h3>Gostou do conteúdo?<br />Experimente o nosso serviço.</h3>
        <p>Primeiro pedido com 20% de desconto para novos clientes. Coleta em domicílio inclusa.</p>
      </div>
      <a
        href="https://wa.me/5535997024901"
        className="btn btn--primary"
        style={{ flexShrink: 0, fontSize: 16, padding: "16px 16px", textAlign: "center" }}
      >
        Solicitar orçamento grátis
      </a>
    </div>
    </>
  );
}
