import type { ContentBlock } from "../../../lib/posts";
import RichText from "../../ui/RichText";
import Callout from "./Callout";
import TipNumber from "./TipNumber";
import ArticleTable from "./ArticleTable";
import ArticleCta from "./ArticleCta";

export default function PostContent({ blocks }: { blocks: ContentBlock[] }) {
  return (
    <article className="post-content" id="articleContent">
      {blocks.map((block, i) => {
        switch (block.type) {
          case "paragraph":
            return (
              <p key={i}>
                <RichText text={block.text} />
              </p>
            );
          case "heading":
            return (
              <h2 id={block.id} key={i}>
                {block.text}
              </h2>
            );
          case "callout":
            return <Callout key={i} icon={block.icon} title={block.title} text={block.text} />;
          case "tipNumber":
            return <TipNumber key={i} number={block.number} title={block.title} text={block.text} />;
          case "blockquote":
            return (
              <blockquote className="blockquote" key={i}>
                <p>&quot;{block.text}&quot;</p>
                <cite>— {block.cite}</cite>
              </blockquote>
            );
          case "table":
            return <ArticleTable key={i} headers={block.headers} rows={block.rows} />;
          case "list":
            return block.ordered ? (
              <ol key={i}>
                {block.items.map((item, j) => (
                  <li key={j}>
                    <RichText text={item} />
                  </li>
                ))}
              </ol>
            ) : (
              <ul key={i}>
                {block.items.map((item, j) => (
                  <li key={j}>
                    <RichText text={item} />
                  </li>
                ))}
              </ul>
            );
          case "cta":
            return (
              <ArticleCta
                key={i}
                icon={block.icon}
                title={block.title}
                text={block.text}
                href={block.href}
                label={block.label}
              />
            );
          default:
            return null;
        }
      })}
    </article>
  );
}
