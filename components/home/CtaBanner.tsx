import Link from "next/link";

export default function CtaBanner() {
  return (
    <section className="section">
      <div className="container">
        <div className="cta-banner">
          <h2>Pronto para ter suas roupas impecáveis?</h2>
          <p>Faça seu primeiro pedido. Sem necessidade de cartão para começar.</p>
          <div className="cta-banner-actions">
            <Link href="/#contato" className="btn btn--white">
              Solicitar orçamento grátis
            </Link>
            <Link href="/#calculadora" className="btn btn--yellow">
              Calcular meu pedido
            </Link>
          </div>
        </div>
      </div>
    </section>
  );
}
