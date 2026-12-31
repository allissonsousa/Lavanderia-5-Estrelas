import Image from "next/image";

export default function PageHero() {
  return (
    <section className="about-hero" aria-labelledby="about-title">
      <div className="container about-hero-inner">
        <div className="about-hero-text">
          <h1 id="about-title">Começamos em 2018, com uma máquina em um cômodo de garagem.</h1>
          <p>
            Hoje somos quatro pessoas cuidando da roupa de famílias, hotéis e clínicas de Areado e região. O capricho é o
            mesmo do primeiro dia.
          </p>
        </div>
        <div className="about-hero-photo">
          <Image
            src="/assets/fotos/fachada.webp"
            alt="Fachada da Lavanderia 5 Estrelas na Rua Alfenas, 837"
            fill
            priority
            sizes="(max-width: 900px) 100vw, 560px"
          />
        </div>
      </div>
      <div className="about-hero-band" aria-hidden>
        <div className="barrado" />
      </div>
    </section>
  );
}
