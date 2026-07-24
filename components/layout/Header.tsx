"use client";

import { useEffect, useState } from "react";
import Image from "next/image";
import Link from "next/link";
import { usePathname } from "next/navigation";

const NAV_LINKS = [
  { href: "/#servicos", label: "Serviços" },
  { href: "/#planos", label: "Planos" },
  { href: "/#depoimentos", label: "Depoimentos" },
  { href: "/#contato", label: "Contato" },
  { href: "/sobre", label: "Sobre nós", match: "/sobre" },
  { href: "/blog", label: "Blog", match: "/blog" },
];

export default function Header() {
  const pathname = usePathname();
  const [scrolled, setScrolled] = useState(false);
  const [menuOpen, setMenuOpen] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 20);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  useEffect(() => {
    setMenuOpen(false);
  }, [pathname]);

  return (
    <header className={`header ${scrolled ? "scrolled" : ""}`}>
      <div className="container">
        <nav className="nav">
          <Link href="/" className="logo" aria-label="Lavanderia 5 Estrelas — Início">
            <Image
              src="/assets/img/logo.jpeg"
              alt="Lavanderia 5 Estrelas"
              width={44}
              height={44}
              style={{ height: 44, width: "auto", paddingBottom: 10 }}
              priority
            />
            <div className="logo-text">
              <span className="logo-tagline">Qualidade superior</span>
            </div>
          </Link>

          <ul className="nav-links" role="list">
            {NAV_LINKS.map((link) => (
              <li key={link.href}>
                <Link href={link.href} className={link.match && pathname.startsWith(link.match) ? "active" : ""}>
                  {link.label}
                </Link>
              </li>
            ))}
          </ul>

          <div className="nav-cta">
            <Link href="/#calculadora" className="btn btn--primary" style={{ padding: "10px 20px", fontSize: 13 }}>
              Orçamento grátis
            </Link>
          </div>

          <button
            className={`hamburger ${menuOpen ? "open" : ""}`}
            aria-label="Abrir menu"
            aria-expanded={menuOpen}
            onClick={() => setMenuOpen((v) => !v)}
          >
            <span></span>
            <span></span>
            <span></span>
          </button>
        </nav>
      </div>

      <div className={`mobile-menu ${menuOpen ? "open" : ""}`} role="navigation" aria-label="Menu mobile">
        {NAV_LINKS.map((link) => (
          <Link key={link.href} href={link.href} onClick={() => setMenuOpen(false)}>
            {link.label}
          </Link>
        ))}
        <Link href="/#calculadora" onClick={() => setMenuOpen(false)}>
          Orçamento grátis
        </Link>
      </div>
    </header>
  );
}
