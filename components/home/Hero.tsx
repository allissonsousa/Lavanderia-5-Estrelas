import Image from "next/image";
import { FaWhatsapp } from "react-icons/fa";
import { whatsappUrl } from "../../lib/site";

const FACTS = [
  { title: "Coleta grátis", text: "e entrega também, em Areado" },
  { title: "Expresso em 24 horas", text: "quando você tem pressa" },
  { title: "Não ficou bom?", text: "Lavamos de novo, sem custo" },
];

export default function Hero() {
  return (
    <section className="hero" aria-labelledby="hero-title">
      <div className="container hero-inner">
        <div className="hero-content">
          <h1 id="hero-title">Roupa limpa, cheirosa e dobrada, sem sair de casa.</h1>
          <p className="hero-desc">
            A gente busca na sua porta, lava, passa e devolve tudo pronto para guardar. Você fica com o tempo livre.
          </p>
          <div className="hero-actions">
            <a href="#calculadora" className="btn btn--primary btn--large">
              Ver preços e montar pedido
            </a>
            <a href={whatsappUrl()} className="btn btn--quiet btn--large" target="_blank" rel="noopener noreferrer">
              <FaWhatsapp size={20} aria-hidden /> Pedir pelo WhatsApp
            </a>
          </div>
        </div>

        <div className="hero-photo">
          <Image
            src="/assets/fotos/hero-manta-cheirosa.webp"
            alt="Mulher sorrindo ao sentir o cheiro de uma manta recém-lavada"
            fill
            priority
            sizes="(max-width: 900px) 100vw, 520px"
          />
        </div>
      </div>

      <div className="hero-band">
        <div className="barrado" aria-hidden />
        <ul className="container hero-facts">
          {FACTS.map((fact) => (
            <li key={fact.title}>
              <strong>{fact.title}</strong>
              <span>{fact.text}</span>
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}
