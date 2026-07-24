"use client";

import { useEffect, useState } from "react";
import { List } from "lucide-react";
import type { TocSection } from "../../lib/posts";

export default function Toc({ sections }: { sections: TocSection[] }) {
  const [active, setActive] = useState(sections[0]?.id ?? "");

  useEffect(() => {
    const onScroll = () => {
      let current = "";
      sections.forEach((section) => {
        const el = document.getElementById(section.id);
        if (el && window.scrollY >= el.offsetTop - 120) {
          current = section.id;
        }
      });
      if (current) setActive(current);
    };

    window.addEventListener("scroll", onScroll, { passive: true });
    onScroll();
    return () => window.removeEventListener("scroll", onScroll);
  }, [sections]);

  return (
    <div className="toc">
      <div className="toc-header">
        <List size={14} /> Índice do artigo
      </div>
      <div className="toc-body">
        {sections.map((section, i) => (
          <a href={`#${section.id}`} className={`toc-item ${active === section.id ? "active" : ""}`} key={section.id}>
            <span className="toc-num">{String(i + 1).padStart(2, "0")}</span> {section.label}
          </a>
        ))}
      </div>
    </div>
  );
}
