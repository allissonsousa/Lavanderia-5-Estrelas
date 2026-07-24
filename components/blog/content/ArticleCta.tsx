import type { LucideIcon } from "lucide-react";

export default function ArticleCta({
  icon: Icon,
  title,
  text,
  href,
  label,
}: {
  icon: LucideIcon;
  title: string;
  text: string;
  href: string;
  label: string;
}) {
  return (
    <div className="article-cta">
      <div className="article-cta-icon">
        <Icon size={48} />
      </div>
      <div>
        <h3>{title}</h3>
        <p>{text}</p>
        <a href={href} className="btn btn--white" style={{ color: "var(--blue-deeper)", display: "inline-flex" }}>
          {label} →
        </a>
      </div>
    </div>
  );
}
