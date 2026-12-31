import { FaWhatsapp } from "react-icons/fa";
import type { TocSection } from "../../lib/posts";
import { whatsappUrl } from "../../lib/site";
import Toc from "./Toc";

export default function PostSidebar({ toc }: { toc: TocSection[] }) {
  return (
    <aside className="post-sidebar">
      <Toc sections={toc} />
      <div className="sidebar-cta">
        <h2>Prefere deixar com a gente?</h2>
        <p>Buscamos e entregamos grátis em Areado. O primeiro pedido tem 20% de desconto.</p>
        <a href={whatsappUrl()} className="btn btn--primary" target="_blank" rel="noopener noreferrer">
          <FaWhatsapp size={18} aria-hidden /> Pedir coleta
        </a>
      </div>
    </aside>
  );
}
