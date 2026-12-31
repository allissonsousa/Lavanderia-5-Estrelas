export default function ArticleCta({ title, text, href, label }: { title: string; text: string; href: string; label: string }) {
  return (
    <div className="article-cta">
      <h3>{title}</h3>
      <p>{text}</p>
      <a href={href} className="btn btn--yellow">
        {label}
      </a>
    </div>
  );
}
