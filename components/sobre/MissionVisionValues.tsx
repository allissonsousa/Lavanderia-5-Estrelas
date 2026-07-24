import Reveal from "../layout/Reveal";

export default function MissionVisionValues() {
  return (
    <section className="section" aria-label="Missão, Visão e Valores">
      <div className="container">
        <Reveal className="section-header section-header--center">
          <span className="badge">Quem somos</span>
          <h2 className="section-title">Nossa <span>essência</span></h2>
          <p className="section-subtitle">Os princípios que guiam cada peça que lavamos e cada cliente que atendemos.</p>
        </Reveal>
        <Reveal className="mvv-grid">
          <div className="mvv-card" style={{ backgroundImage: "url(/assets/icons/alvo.png)" }}>
            <div className="mvv-label">Missão</div>
            <div className="mvv-title">Cuidar com propósito</div>
            <p className="mvv-text">
              Oferecer serviços de lavanderia de altíssima qualidade, com respeito ao tempo e às roupas dos nossos
              clientes, tornando o dia a dia mais prático e agradável.
            </p>
          </div>
          <div className="mvv-card mvv-card--visao" style={{ backgroundImage: "url(/assets/icons/escudo.png)" }}>
            <div className="mvv-label">Visão</div>
            <div className="mvv-title">Ser referência no cuidado</div>
            <p className="mvv-text">
              Permanecer sendo a lavanderia referência da região, expandindo para 3 unidades e transformando o setor
              com inovação e sustentabilidade.
            </p>
          </div>
          <div className="mvv-card" style={{ backgroundImage: "url(/assets/icons/sabonete.png)" }}>
            <div className="mvv-label">Valores</div>
            <div className="mvv-title">O que nos move</div>
            <p className="mvv-text">
              Qualidade sem concessões · Honestidade em cada centavo cobrado · Respeito pelas pessoas e pelo meio
              ambiente · Inovação constante · Paixão pelo que fazemos.
            </p>
          </div>
        </Reveal>
      </div>
    </section>
  );
}
