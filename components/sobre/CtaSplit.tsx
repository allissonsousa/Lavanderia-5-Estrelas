import Image from "next/image";
import Link from "next/link";
import Reveal from "../layout/Reveal";

const WORK_ITEMS = [
  { icon: "/assets/icons/camiseta.png", label: "Roupas do dia a dia e roupas sociais" },
  { icon: "/assets/icons/cama-de-casal.png", label: "Cama, banho e enxoval completo" },
  { icon: "/assets/icons/cobertor.png", label: "Cobertores, edredons e cortinas" },
  { icon: "/assets/icons/predio-comercial.png", label: "Empresas, hotéis e condomínios" },
  { icon: "/assets/icons/raio-1.png", label: "Serviço expresso em 24 horas" },
];

export default function CtaSplit() {
  return (
    <section className="section" aria-label="Ação final">
      <div className="container">
        <Reveal className="cta-split">
          <div className="cta-split-left">
            <h2>Quer fazer parte da família 5 Estrelas?</h2>
            <p>
              Experimente nossos serviços e entenda por que mais de 5.000 clientes confiam em nós todo mês. Primeiro
              pedido com 20% de desconto.
            </p>
            <Link href="/#contato" className="btn btn--white" style={{ alignSelf: "flex-start", color: "var(--blue-deeper)" }}>
              Solicitar orçamento grátis →
            </Link>
          </div>
          <div className="cta-split-right">
            <h3>Trabalhamos com</h3>
            <div className="work-items">
              {WORK_ITEMS.map((item) => (
                <div className="work-item" key={item.label}>
                  <div className="work-item-icon">
                    <Image src={item.icon} alt="" width={20} height={20} aria-hidden />
                  </div>
                  {item.label}
                </div>
              ))}
            </div>
          </div>
        </Reveal>
      </div>
    </section>
  );
}
