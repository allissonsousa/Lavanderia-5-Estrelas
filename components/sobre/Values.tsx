import Image from "next/image";
import Reveal from "../layout/Reveal";

const VALUES = [
  {
    icon: "/assets/icons/sabonete.png",
    title: "Produtos Sustentáveis",
    text: "Usamos produtos biodegradáveis e hipoalergênicos, que cuidam das suas roupas e do planeta ao mesmo tempo.",
  },
  {
    icon: "/assets/icons/relogio-de-parede.png",
    title: "Pontualidade",
    text: "Prazo combinado é prazo cumprido. Nosso índice de entrega no prazo é de 99,2% — porque sabemos que você depende de nós.",
  },
  {
    icon: "/assets/icons/escudo.png",
    title: "Garantia Total",
    text: "Se uma peça não ficar como esperado, refazemos o serviço sem custo. Sem discussão. Sua satisfação é inegociável.",
  },
  {
    icon: "/assets/icons/construcao-de-confianca.png",
    title: "Transparência",
    text: "Preços claros, sem surpresas. O que você vê na calculadora é o que você paga. Sem taxas ocultas, nunca.",
  },
  {
    icon: "/assets/icons/gotas-de-agua.png",
    title: "Responsabilidade Ambiental",
    text: "Reduzimos o consumo de água em 35% com tecnologia moderna e reaproveitamos a água de enxágue no processo de pré-lavagem.",
  },
  {
    icon: "/assets/icons/cuidados-de-saude.png",
    title: "Atendimento Humanizado",
    text: "Para nós, você não é um número. Cada cliente tem seu histórico, suas preferências e merece atenção personalizada sempre.",
  },
];

export default function Values() {
  return (
    <section className="section" aria-label="Nossos valores">
      <div className="container">
        <Reveal className="section-header section-header--center">
          <span className="badge">Como trabalhamos</span>
          <h2 className="section-title">Os princípios que nos <span>guiam</span></h2>
        </Reveal>
        <div className="values-grid">
          {VALUES.map((value, i) => (
            <Reveal className="value-card" delay={((i % 3) + 1) as 1 | 2 | 3} key={value.title}>
              <Image src={value.icon} alt="" width={50} height={50} className="value-icon" aria-hidden />
              <div className="value-title">{value.title}</div>
              <p className="value-text">{value.text}</p>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}
