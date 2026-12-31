import { SITE } from "../../lib/site";

const QUESTIONS = [
  {
    q: "Quanto custa a coleta?",
    a: "Nada. A coleta e a entrega são grátis em Areado. Se você mora fora da cidade, chame no WhatsApp para combinar.",
  },
  {
    q: "Em quanto tempo a roupa volta?",
    a: "O prazo padrão é de 3 dias úteis. No serviço expresso, entregamos em até 24 horas.",
  },
  {
    q: "E se eu não gostar do resultado?",
    a: "Avise a gente. Lavamos de novo sem cobrar nada.",
  },
  {
    q: "O preço do site é o valor final?",
    a: "É uma estimativa bem próxima. O valor pode mudar conforme o tamanho e o material da peça, e é confirmado com você no balcão.",
  },
  {
    q: "Posso levar a roupa até a loja?",
    a: `Pode. Estamos na ${SITE.street}, em Areado. Horário: ${SITE.hours.toLowerCase()}.`,
  },
];

export default function Faq() {
  return (
    <section className="section faq" id="duvidas" aria-labelledby="faq-title">
      <div className="container faq-inner">
        <h2 className="section-title" id="faq-title">
          Dúvidas comuns
        </h2>
        <div className="faq-list">
          {QUESTIONS.map(({ q, a }) => (
            <details key={q}>
              <summary>{q}</summary>
              <p>{a}</p>
            </details>
          ))}
        </div>
      </div>
    </section>
  );
}
