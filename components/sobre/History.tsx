import Image from "next/image";
import { Star } from "lucide-react";
import Reveal from "../layout/Reveal";

const TIMELINE = [
  {
    year: "2018 · Fundação",
    title: "O começo de tudo",
    text: "Paulo Roberto inaugurou a primeira unidade da Lavanderia 5 Estrelas no centro da cidade em um pequeno cômodo de garagem, com apenas 1 máquina e muita vontade de fazer diferente.",
  },
  {
    year: "2019 · Expansão",
    title: "Crescimento e reconhecimento",
    text: "Com a demanda crescendo, ampliamos o espaço, dobramos a capacidade e conquistamos mais máquinas e melhores fornecedores.",
  },
  {
    year: "2020 · Inovação",
    title: "Coleta e entrega em domicílio",
    text: "Lançamos o serviço de coleta e entrega, revolucionando a experiência do cliente. Em 6 meses, 70% dos pedidos já eram feitos com esse modelo.",
  },
  {
    year: "2022 · Crescimento",
    title: "Expansão de serviços",
    text: "As demandas e o número de clientes não paravam de crescer. Expandimos para uma alocação maior e com mais variedades de serviços.",
  },
  {
    year: "2023 · Planos mensais",
    title: "Assinaturas e fidelidade",
    text: "Os planos de mensalidade já eram um sucesso desde o início da lavanderia, e mais clientes fiéis passaram a aderir a esse serviço.",
  },
  {
    year: "2026 · Hoje",
    title: "8 anos e muitos sonhos ainda",
    text: "Celebramos 8 anos com mais de 5.000 clientes, 4 colaboradores e o objetivo de abrir a segunda unidade futuramente. A jornada continua...",
  },
];

export default function History() {
  return (
    <section className="section" id="historia" aria-label="Nossa história">
      <div className="container">
        <div className="history-layout">
          <div className="history-aside">
            <div className="section-header">
              <span className="badge">Linha do tempo</span>
              <h2 className="section-title">Nossa <span>jornada</span></h2>
              <p className="section-subtitle">Uma história construída com trabalho, dedicação e muito amor pelo que fazemos.</p>
            </div>
            <div className="history-img-stack">
              <div className="history-img-main">
                <Image src="/assets/lavanderia.jpg" alt="Foto da lavanderia" fill sizes="(max-width: 1024px) 100vw, 50vw" />
              </div>
              <div className="history-img-float">
                <strong>
                  <Star size={28} fill="currentColor" /> 4.9
                </strong>
                <span>
                  Avaliação média
                  <br />
                  Google
                </span>
              </div>
            </div>
          </div>

          <div className="timeline" role="list">
            {TIMELINE.map((item, i) => (
              <Reveal className="timeline-item" delay={((i % 3) + 1) as 1 | 2 | 3} key={item.year}>
                <div className="timeline-dot" aria-hidden />
                <div className="timeline-year">{item.year}</div>
                <h3 className="timeline-title">{item.title}</h3>
                <p className="timeline-text">{item.text}</p>
              </Reveal>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
