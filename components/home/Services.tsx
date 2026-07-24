"use client";

import { useEffect } from "react";
import Image from "next/image";
import SectionHeader from "../ui/SectionHeader";

type Service = {
  title: string;
  desc: string;
  image: string;
  prices: string[];
  slide: "left" | "right";
};

const SERVICES: Service[] = [
  {
    title: "Lavagem Convencional",
    desc: "Ideal para roupas do dia a dia. Lavagem, centrifugação e secagem com máxima eficiência.",
    image:
      "https://plus.unsplash.com/premium_photo-1664202526535-c01e4b0c42b7?q=80&w=800&auto=format&fit=crop",
    prices: ["A partir de R$3,00/peça"],
    slide: "left",
  },
  {
    title: "Passadoria",
    desc: "Acabamento impecável com passadoria profissional a vapor. Entregamos em cabides.",
    image:
      "https://plus.unsplash.com/premium_photo-1726876859106-9deef9531e05?q=80&w=800&auto=format&fit=crop",
    prices: ["A partir de R$3,00/peça"],
    slide: "left",
  },
  {
    title: "Cama e Banho",
    desc: "Lençóis, fronhas, toalhas e edredons. Higienização profunda e amaciamento.",
    image:
      "https://plus.unsplash.com/premium_photo-1723402289760-5dbb9997795d?q=80&w=800&auto=format&fit=crop",
    prices: ["A partir de R$6,00/peça"],
    slide: "left",
  },
  {
    title: "Peças Especiais",
    desc: "Cobertores, edredons, e cortinas com higienização especializada.",
    image: "https://images.unsplash.com/photo-1771039621838-4c8dd6ae0f9d?q=80&w=800&auto=format&fit=crop",
    prices: ["Cobertores e edredons a partir de R$20,00", "Cortinas a partir de R$8,00/mt linear"],
    slide: "right",
  },
  {
    title: "Empresarial",
    desc: "Atendimento para hotéis, clínicas e empresas com volume e condições especiais.",
    image:
      "https://plus.unsplash.com/premium_photo-1723708939507-b7e4bc869786?q=80&w=800&auto=format&fit=crop",
    prices: ["Planos personalizados"],
    slide: "right",
  },
  {
    title: "Tapetes",
    desc: "Tapetes e passadeiras com higienização especializada para renovar seus ambientes.",
    image: "https://images.unsplash.com/photo-1762758889413-64d717f81b0d?q=80&w=800&auto=format&fit=crop",
    prices: ["A partir de R$12,00/mt²"],
    slide: "right",
  },
];

export default function Services() {
  useEffect(() => {
    const cards = document.querySelectorAll(".service-card");
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            entry.target.classList.add("visible");
            observer.unobserve(entry.target);
          }
        });
      },
      { threshold: 0.15 }
    );
    cards.forEach((card) => observer.observe(card));
    return () => observer.disconnect();
  }, []);

  return (
    <section className="section" id="servicos" aria-label="Serviços">
      <div className="container">
        <SectionHeader
          badge="O que fazemos"
          title={<>Nossos <span>serviços</span></>}
          subtitle="Soluções completas para cada necessidade — do cotidiano ao especial."
        />
        <div className="services-grid">
          {SERVICES.map((service, i) => (
            <div className={`service-card ${service.slide === "right" ? "slide-right" : ""}`} key={service.title} style={{ transitionDelay: `${0.08 + (i % 3) * 0.1}s` }}>
              <div className="service-card-thumb">
                <Image src={service.image} alt={service.title} fill sizes="(max-width: 768px) 100vw, 33vw" />
              </div>
              <div className="service-card-body">
                <h3 className="service-card-title">{service.title}</h3>
                <p className="service-card-desc">{service.desc}</p>
                {service.prices.map((price) => (
                  <span className="service-card-price" key={price}>
                    {price}
                  </span>
                ))}
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
