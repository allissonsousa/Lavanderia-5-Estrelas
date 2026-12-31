import Image from "next/image";
import { FaWhatsapp } from "react-icons/fa";
import { whatsappUrl } from "../../lib/site";

export default function FirstOrder() {
  return (
    <section className="section first-order-section" aria-labelledby="first-order-title">
      <div className="container">
        <div className="first-order">
          <div className="first-order-text">
            <h2 id="first-order-title">Seu primeiro pedido sai com 20% de desconto</h2>
            <p>Separe o que está no cesto e deixe o resto com a gente. A coleta é grátis em Areado.</p>
            <a
              href={whatsappUrl("Olá! É meu primeiro pedido e quero usar o desconto de 20%.")}
              className="btn btn--yellow btn--large"
              target="_blank"
              rel="noopener noreferrer"
            >
              <FaWhatsapp size={20} aria-hidden /> Pedir minha primeira coleta
            </a>
          </div>
          <div className="first-order-photo">
            <Image
              src="/assets/fotos/varal-quintal.webp"
              alt="Lençóis brancos secando no varal de um quintal verde"
              fill
              sizes="(max-width: 900px) 100vw, 560px"
            />
          </div>
        </div>
      </div>
    </section>
  );
}
