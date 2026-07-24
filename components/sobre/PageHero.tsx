import Image from "next/image";
import Link from "next/link";
import { WashingMachine, Truck } from "lucide-react";

export default function PageHero() {
  return (
    <section className="page-hero" aria-label="Sobre a Lavanderia 5 Estrelas">
      <div
        className="hero-grid-bg"
        aria-hidden
        style={{
          backgroundImage:
            "url(https://images.unsplash.com/photo-1504177847824-d075f5706770?q=80&w=1400&auto=format&fit=crop)",
        }}
      />
      <div className="container">
        <div className="page-hero-inner">
          <div>
            <span className="page-hero-label">Nossa história</span>
            <h1 className="page-hero-title">
              Mais de 8 anos
              <br />
              cuidando do que
              <br />
              <em>você veste</em>
            </h1>
            <p className="page-hero-desc">
              Nascemos de uma paixão por organização e qualidade. Hoje somos referência em lavanderia em Areado e
              região, com uma equipe dedicada e produtos de ponta.
            </p>
            <div className="page-hero-actions">
              <Link href="#historia" className="btn btn--primary">Conheça nossa história</Link>
              <Link href="#equipe" className="btn btn--outline" style={{ color: "rgba(255,255,255,.8)", borderColor: "rgba(255,255,255,.3)" }}>
                Conheça a equipe
              </Link>
            </div>
          </div>

          <div className="page-hero-visual" aria-hidden>
            <div className="page-hero-mosaic">
              <div className="mosaic-cell">
                <Image src="/assets/lavanderia.jpg" alt="Ambiente interno da lavanderia" fill sizes="25vw" />
              </div>
              <div className="mosaic-cell">
                <Image src="/assets/img/roupas.jpeg" alt="Roupas lavadas" fill sizes="25vw" />
              </div>
              <div className="mosaic-cell">
                <WashingMachine size={48} />
              </div>
              <div className="mosaic-cell">
                <Truck size={48} />
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
