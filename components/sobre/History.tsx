import Image from "next/image";

const TIMELINE = [
  {
    year: "2018",
    title: "O começo de tudo",
    text: "Paulo Roberto inaugurou a Lavanderia 5 Estrelas no centro da cidade, em um pequeno cômodo de garagem, com apenas uma máquina e muita vontade de fazer diferente.",
  },
  {
    year: "2019",
    title: "Mais espaço, mais máquinas",
    text: "Com a procura crescendo, ampliamos o espaço, dobramos a capacidade e passamos a trabalhar com fornecedores melhores.",
  },
  {
    year: "2020",
    title: "Coleta e entrega em casa",
    text: "Começamos a buscar e entregar a roupa na porta do cliente. Em seis meses, 70% dos pedidos já eram feitos assim.",
  },
  {
    year: "2022",
    title: "Casa nova",
    text: "Mudamos para um lugar maior e passamos a atender mais tipos de peças e serviços.",
  },
  {
    year: "2023",
    title: "Mais gente nos planos mensais",
    text: "Os planos fazem sucesso desde o início, e cada vez mais famílias passaram a deixar a roupa da semana com a gente.",
  },
  {
    year: "2026",
    title: "Oito anos e muitos sonhos ainda",
    text: "Já são mais de 5.000 clientes, quatro colaboradores e o plano de abrir a segunda unidade.",
  },
];

export default function History() {
  return (
    <section className="section" id="historia" aria-labelledby="historia-titulo">
      <div className="container history">
        <div className="history-aside">
          <h2 className="section-title" id="historia-titulo">
            Nossa história
          </h2>
          <div className="history-photo">
            <Image
              src="/assets/img/roupas.jpeg"
              alt="Araras com roupas de clientes secando ao sol no pátio da lavanderia"
              fill
              sizes="(max-width: 900px) 100vw, 440px"
            />
          </div>
        </div>
        <ol className="timeline">
          {TIMELINE.map((item) => (
            <li key={item.year}>
              <span className="timeline-year">{item.year}</span>
              <div>
                <h3>{item.title}</h3>
                <p>{item.text}</p>
              </div>
            </li>
          ))}
        </ol>
      </div>
    </section>
  );
}
