"use client";

import { useMemo, useState } from "react";
import { Search } from "lucide-react";
import { CATEGORY_LABELS, type PostSummary, type PostCategory } from "../../lib/posts";
import PostCard from "./PostCard";

type Category = "todos" | PostCategory;

const FILTERS: Category[] = ["todos", "dicas", "cuidados", "novidades", "sustentabilidade"];

function normalize(text: string) {
  return text
    .normalize("NFD")
    .replace(/[\u0300-\u036f]/g, "")
    .toLowerCase();
}

export default function BlogExplorer({ posts }: { posts: PostSummary[] }) {
  const [category, setCategory] = useState<Category>("todos");
  const [query, setQuery] = useState("");

  const filtered = useMemo(() => {
    const q = normalize(query.trim());
    return posts.filter((post) => {
      const matchesCategory = category === "todos" || post.category === category;
      const matchesQuery = !q || normalize(`${post.title} ${post.excerpt} ${post.tags.join(" ")}`).includes(q);
      return matchesCategory && matchesQuery;
    });
  }, [posts, category, query]);

  const clearFilters = () => {
    setCategory("todos");
    setQuery("");
  };

  return (
    <>
      <div className="blog-filters">
        <div className="blog-categories" role="group" aria-label="Assunto">
          {FILTERS.map((filter) => (
            <button type="button" key={filter} aria-pressed={category === filter} onClick={() => setCategory(filter)}>
              {filter === "todos" ? "Tudo" : CATEGORY_LABELS[filter]}
            </button>
          ))}
        </div>
        <label className="blog-search">
          <Search size={18} aria-hidden />
          <input
            type="search"
            placeholder="Buscar, ex.: terno"
            aria-label="Buscar artigos"
            value={query}
            onChange={(e) => setQuery(e.target.value)}
          />
        </label>
      </div>

      {filtered.length > 0 ? (
        <div className="posts-grid">
          {filtered.map((post) => (
            <PostCard post={post} key={post.slug} />
          ))}
        </div>
      ) : (
        <div className="posts-empty" role="status">
          <p>Nenhum artigo encontrado com esse filtro.</p>
          <button type="button" className="btn btn--quiet" onClick={clearFilters}>
            Ver todos os artigos
          </button>
        </div>
      )}
    </>
  );
}
