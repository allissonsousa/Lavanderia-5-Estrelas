import Image from "next/image";
import SectionHeader from "../ui/SectionHeader";

const FEATURES = [
  {
    icon: "/assets/icons/raio-1.png",
    title: "Serviço Expresso",
    desc: "Entregamos em até 24 horas para pedidos urgentes, sem abrir mão da qualidade.",
  },
  {
    icon: "/assets/icons/sabonete.png",
    title: "Produtos Premium",
    desc: "Usamos produtos hipoalergênicos e ecológicos que preservam tecidos e cores.",
  },
  {
    icon: "/assets/icons/entrega-rapida.png",
    title: "Coleta e Entrega",
    desc: "Buscamos e entregamos em casa ou no trabalho, no horário que você preferir.",
  },
  {
    icon: "/assets/icons/escudo.png",
    title: "Garantia Total",
    desc: "Se não ficar satisfeito, lavamos novamente sem custo. Sua satisfação em primeiro lugar.",
  },
];

export default function Differentials() {
  return (
    <section className="section section--alt" aria-label="Diferenciais">
      <div className="container">
        <SectionHeader
          center
          badge="Por que nos escolher"
          title={<>O cuidado que suas roupas <span>merecem</span></>}
          subtitle="Combinamos tecnologia de ponta com atenção artesanal para garantir o melhor resultado."
        />
        <div className="features-grid">
          {FEATURES.map((feature) => (
            <div className="feature-card" key={feature.title}>
              <span className="feature-icon">
                <Image src={feature.icon} alt="" width={50} height={50} aria-hidden />
              </span>
              <div className="feature-title">{feature.title}</div>
              <div className="feature-desc">{feature.desc}</div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
