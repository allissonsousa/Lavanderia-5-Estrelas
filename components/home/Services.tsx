import Image from "next/image";
import SectionHeader from "../ui/SectionHeader";
import { categoryAnchor, categoryPriceFrom, formatBRL, priceFrom } from "../../lib/priceTable";
import { whatsappUrl } from "../../lib/site";

type Service = {
  title: string;
  desc: string;
  image: string;
  alt: string;
  price: string;
  href: string;
  action: string;
  size?: "large" | "wide";
};

const SERVICES: Service[] = [
  {
    title: "Roupas do dia a dia",
    desc: "Camisetas, jeans, roupa íntima, uniforme da escola. Lavadas, secas e dobradas.",
    image: "/assets/fotos/servico-dia-a-dia.webp",
    alt: "Mãos dobrando uma pilha de roupas do dia a dia",
    price: `A partir de ${formatBRL(categoryPriceFrom("Roupas do dia a dia"))} por peça`,
    href: `#${categoryAnchor("Roupas do dia a dia")}`,
    action: "Ver preços",
    size: "large",
  },
  {
    title: "Passadoria",
    desc: "Passada a vapor e entregue no cabide.",
    image: "/assets/fotos/servico-passadoria.webp",
    alt: "Ferro de passar moderno ao lado de um ferro antigo a brasa",
    price: `A partir de ${formatBRL(3)} por peça`,
    href: `#${categoryAnchor("Roupas sociais")}`,
    action: "Ver roupas sociais",
  },
  {
    title: "Cama e banho",
    desc: "Lençóis, fronhas, toalhas e roupões.",
    image: "/assets/fotos/servico-cama-banho.webp",
    alt: "Toalha azul dobrada ao lado de um vaso de planta",
    price: `A partir de ${formatBRL(categoryPriceFrom("Cama e banho"))} por peça`,
    href: `#${categoryAnchor("Cama e banho")}`,
    action: "Ver preços",
  },
  {
    title: "Cobertores, edredons e cortinas",
    desc: "As peças grandes que não cabem na máquina de casa.",
    image: "/assets/fotos/servico-cobertores.webp",
    alt: "Pessoa carregando mantas de tricô dobradas",
    price: `Cobertores a partir de ${formatBRL(priceFrom("Cobertor", "Edredom"))}`,
    href: `#${categoryAnchor("Peças especiais")}`,
    action: "Ver preços",
    size: "wide",
  },
  {
    title: "Tapetes",
    desc: "Tapetes e passadeiras, com preço pelo tamanho.",
    image: "/assets/fotos/servico-tapetes.webp",
    alt: "Sala clara com sofá, planta e tapete estampado",
    price: `A partir de ${formatBRL(priceFrom("Tapete"))} por m²`,
    href: `#${categoryAnchor("Peças especiais")}`,
    action: "Ver preços",
    size: "wide",
  },
  {
    title: "Hotéis, clínicas e empresas",
    desc: "Uniformes e enxoval com volume e condições combinadas.",
    image: "/assets/fotos/servico-empresas.webp",
    alt: "Pilha de toalhas brancas limpas",
    price: "Preço sob consulta",
    href: whatsappUrl("Olá! Gostaria de um orçamento para a minha empresa."),
    action: "Pedir orçamento",
    size: "wide",
  },
];

export default function Services() {
  return (
    <section className="section" id="servicos" aria-label="Serviços">
      <div className="container">
        <SectionHeader title="O que a gente lava" subtitle="Da camiseta de todo dia ao tapete da sala." />
        <ul className="services-grid">
          {SERVICES.map((service) => {
            const external = service.href.startsWith("http");
            return (
              <li className={`service ${service.size ? `service--${service.size}` : ""}`} key={service.title}>
                <div className="service-photo">
                  <Image
                    src={service.image}
                    alt={service.alt}
                    fill
                    sizes={service.size ? "(max-width: 900px) 100vw, 580px" : "(max-width: 900px) 100vw, 290px"}
                  />
                </div>
                <div className="service-body">
                  <h3>{service.title}</h3>
                  <p>{service.desc}</p>
                  <div className="service-footer">
                    <span className="service-price">{service.price}</span>
                    <a
                      href={service.href}
                      className="service-link"
                      aria-label={`${service.action}: ${service.title}`}
                      {...(external ? { target: "_blank", rel: "noopener noreferrer" } : {})}
                    >
                      {service.action}
                    </a>
                  </div>
                </div>
              </li>
            );
          })}
        </ul>
      </div>
    </section>
  );
}
