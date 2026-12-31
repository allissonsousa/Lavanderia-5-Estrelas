import Image from "next/image";
import Link from "next/link";
import { SITE, whatsappUrl } from "../../lib/site";

export default function Footer() {
  const year = new Date().getFullYear();

  return (
    <footer className="footer">
      <div className="barrado" aria-hidden />
      <div className="container footer-grid">
        <div className="footer-brand">
          <Image src="/assets/icons/logo-head.png" alt="Lavanderia 5 Estrelas" width={96} height={96} />
          <p>Cuidando da roupa das famílias de Areado desde {SITE.foundedYear}.</p>
        </div>

        <nav aria-label="Rodapé">
          <h2>No site</h2>
          <ul>
            <li><Link href="/#servicos">Serviços</Link></li>
            <li><Link href="/#calculadora">Preços por peça</Link></li>
            <li><Link href="/#planos">Planos mensais</Link></li>
            <li><Link href="/#duvidas">Dúvidas comuns</Link></li>
            <li><Link href="/sobre">Sobre nós</Link></li>
            <li><Link href="/blog">Dicas de cuidado</Link></li>
          </ul>
        </nav>

        <div>
          <h2>Fale com a gente</h2>
          <ul>
            <li><a href={whatsappUrl()} target="_blank" rel="noopener noreferrer">WhatsApp {SITE.phoneDisplay}</a></li>
            <li><a href={SITE.phoneHref}>Ligar para a loja</a></li>
            <li><a href={`mailto:${SITE.email}`}>{SITE.email}</a></li>
          </ul>
        </div>

        <div>
          <h2>Venha até a loja</h2>
          <address>
            {SITE.street}
            <br />
            {SITE.city}
          </address>
          <p>{SITE.hours}</p>
          <a href={SITE.mapsUrl} className="footer-map" target="_blank" rel="noopener noreferrer">
            Ver no mapa
          </a>
        </div>
      </div>

      <div className="container footer-bottom">
        <span>© {year} Lavanderia 5 Estrelas</span>
        <a href="https://www.instagram.com/aspixelweb" target="_blank" rel="noopener noreferrer">
          Site por ASPIXEL Web Technology
        </a>
      </div>
    </footer>
  );
}
