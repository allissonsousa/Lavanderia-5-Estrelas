const VALUES = [
  {
    title: "Prazo combinado é prazo cumprido",
    text: "Nosso índice de entrega no prazo é de 99,2%, porque sabemos que você depende da gente.",
  },
  {
    title: "Preço à vista",
    text: "Os valores por peça ficam publicados no site. Você sabe quanto vai gastar antes de mandar a roupa.",
  },
  {
    title: "Ficou ruim, refazemos",
    text: "Se uma peça não ficar como esperado, lavamos de novo sem custo e sem discussão.",
  },
  {
    title: "Produtos gentis",
    text: "Usamos produtos biodegradáveis e hipoalergênicos, que cuidam da roupa, da pele e do planeta.",
  },
  {
    title: "Água sem desperdício",
    text: "Reduzimos o consumo em 35% e reaproveitamos a água do enxágue na pré-lavagem.",
  },
  {
    title: "Você não é um número",
    text: "Cada cliente tem seu histórico e suas preferências, e a gente lembra delas.",
  },
];

export default function Values() {
  return (
    <section className="section" aria-labelledby="valores-titulo">
      <div className="container values">
        <div className="values-intro">
          <h2 className="section-title" id="valores-titulo">
            Nosso jeito de trabalhar
          </h2>
          <p>
            Queremos deixar o seu dia mais prático, com respeito ao seu tempo e às suas roupas. E seguir sendo a lavanderia
            de confiança da região enquanto crescemos.
          </p>
        </div>
        <dl className="values-list">
          {VALUES.map((value) => (
            <div key={value.title}>
              <dt>{value.title}</dt>
              <dd>{value.text}</dd>
            </div>
          ))}
        </dl>
      </div>
    </section>
  );
}
