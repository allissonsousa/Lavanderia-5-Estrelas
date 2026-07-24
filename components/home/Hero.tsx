import Image from "next/image";
import Link from "next/link";
import { Star, Truck } from "lucide-react";

export default function Hero() {
  return (
    <section className="hero" aria-label="Bem-vindo">
      <div className="container">
        <div className="hero-inner">
          <div className="hero-content">
            <span className="hero-label">#1 em Areado/MG</span>
            <h1 className="hero-title">
              Suas roupas com
              <br />
              <span className="highlight">cuidado profissional</span>
            </h1>
            <p className="hero-desc">
              Lavagem, secagem e passadoria com qualidade superior. Entrega em domicílio, serviço expresso e planos
              mensais para sua praticidade.
            </p>
            <div className="hero-actions">
              <Link href="/#calculadora" className="btn btn--primary">
                Calcular preço agora
              </Link>
              <Link href="/#planos" className="btn btn--outline">
                Ver planos
              </Link>
            </div>
            <div className="hero-stats">
              <div>
                <div className="hero-stat-value">+5.000</div>
                <div className="hero-stat-label">Clientes satisfeitos</div>
              </div>
              <div>
                <div className="hero-stat-value">{new Date().getFullYear() - 2018} anos</div>
                <div className="hero-stat-label">De experiência</div>
              </div>
              <div>
                <div className="hero-stat-value">24h</div>
                <div className="hero-stat-label">Serviço expresso</div>
              </div>
            </div>
          </div>

          <div className="hero-visual">
            <div className="hero-image-wrap">
              <Image src="/assets/lavanderia.jpg" alt="Roupas limpas e organizadas" fill priority sizes="(max-width: 1024px) 100vw, 50vw" />
            </div>
            <div className="hero-badge">
              <div className="hero-badge-icon">
                <Star size={20} fill="currentColor" />
              </div>
              <div className="hero-badge-text">
                <strong>Avaliação 4.9/5</strong>
                <span>+300 avaliações</span>
              </div>
            </div>
            <div className="hero-badge2">
              <div className="icon">
                <Truck size={32} />
              </div>
              <span>
                Coleta e entrega grátis
                <br />
                em nossa cidade
              </span>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
