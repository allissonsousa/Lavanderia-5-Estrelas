"use client";

import { useEffect, useState } from "react";
import Image from "next/image";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { Menu, Phone, X } from "lucide-react";
import { FaWhatsapp } from "react-icons/fa";
import { SITE, whatsappUrl } from "../../lib/site";

const NAV_LINKS = [
  { href: "/#servicos", label: "Serviços" },
  { href: "/#calculadora", label: "Preços" },
  { href: "/#planos", label: "Planos" },
  { href: "/sobre", label: "Sobre nós", match: "/sobre" },
  { href: "/blog", label: "Dicas", match: "/blog" },
  { href: "/#contato", label: "Contato" },
];

export default function Header() {
  const pathname = usePathname();
  const [menuOpen, setMenuOpen] = useState(false);

  useEffect(() => {
    setMenuOpen(false);
  }, [pathname]);

  useEffect(() => {
    if (!menuOpen) return;
    const onKeyDown = (event: KeyboardEvent) => {
      if (event.key === "Escape") setMenuOpen(false);
    };
    document.addEventListener("keydown", onKeyDown);
    return () => document.removeEventListener("keydown", onKeyDown);
  }, [menuOpen]);

  return (
    <>
      <p className="topbar">
        <span>
          <strong>20% de desconto</strong> no primeiro pedido
        </span>
        <span className="topbar-extra">Coleta e entrega grátis em Areado</span>
      </p>

      <header className="header">
        <div className="container header-inner">
          <Link href="/" className="header-logo" aria-label="Lavanderia 5 Estrelas, página inicial">
            <Image src="/assets/img/logo.jpeg" alt="" width={663} height={292} sizes="130px" priority />
          </Link>

          <nav className="header-nav" aria-label="Principal">
            {NAV_LINKS.map((link) => {
              const active = Boolean(link.match && pathname.startsWith(link.match));
              return (
                <Link key={link.href} href={link.href} aria-current={active ? "page" : undefined}>
                  {link.label}
                </Link>
              );
            })}
          </nav>

          <div className="header-actions">
            <a href={SITE.phoneHref} className="header-phone">
              <Phone size={17} aria-hidden /> {SITE.phoneDisplay}
            </a>
            <a href={whatsappUrl()} className="btn btn--primary btn--small" target="_blank" rel="noopener noreferrer">
              Pedir coleta
            </a>
            <button
              type="button"
              className="menu-toggle"
              aria-label={menuOpen ? "Fechar menu" : "Abrir menu"}
              aria-expanded={menuOpen}
              aria-controls="menu-celular"
              onClick={() => setMenuOpen((open) => !open)}
            >
              {menuOpen ? <X size={26} aria-hidden /> : <Menu size={26} aria-hidden />}
            </button>
          </div>
        </div>

        <nav id="menu-celular" className="mobile-menu" hidden={!menuOpen} aria-label="Menu do celular">
          {NAV_LINKS.map((link) => (
            <Link key={link.href} href={link.href} onClick={() => setMenuOpen(false)}>
              {link.label}
            </Link>
          ))}
          <div className="mobile-menu-contact">
            <a href={whatsappUrl()} className="btn btn--whatsapp" target="_blank" rel="noopener noreferrer">
              <FaWhatsapp size={19} aria-hidden /> Chamar no WhatsApp
            </a>
            <a href={SITE.phoneHref} className="btn btn--quiet">
              <Phone size={18} aria-hidden /> Ligar para {SITE.phoneDisplay}
            </a>
            <p>{SITE.hours}</p>
          </div>
        </nav>
      </header>
    </>
  );
}
