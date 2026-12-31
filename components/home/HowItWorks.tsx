const STEPS = [
  {
    title: "Você chama",
    text: "Monte o pedido aqui no site ou mande uma mensagem no WhatsApp. Combinamos o melhor horário para buscar.",
  },
  {
    title: "A gente cuida",
    text: "Separamos por cor e tecido, lavamos, secamos e passamos com produtos hipoalergênicos.",
  },
  {
    title: "Volta pronta para guardar",
    text: "Entregamos na sua porta em até 3 dias úteis. No expresso, em até 24 horas.",
  },
];

export default function HowItWorks() {
  return (
    <section className="section how" id="como-funciona" aria-labelledby="como-funciona-titulo">
      <div className="container how-inner">
        <h2 className="section-title" id="como-funciona-titulo">
          Como funciona
        </h2>
        <ol className="how-steps">
          {STEPS.map((step, i) => (
            <li key={step.title}>
              <span className="how-number" aria-hidden>
                {i + 1}
              </span>
              <h3>{step.title}</h3>
              <p>{step.text}</p>
            </li>
          ))}
        </ol>
      </div>
    </section>
  );
}
