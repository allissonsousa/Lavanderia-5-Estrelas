const CERTS = [
  "Melhor Lavanderia em Areado 2025",
  "Empresa Sustentável SEBRAE",
  "Nota 4.8 no Google",
  "ISO 9001, Gestão de Qualidade",
  "Certificado Uso Racional da Água",
  "Procon, Empresa Confiável",
];

export default function Certifications() {
  return (
    <section className="certs" aria-labelledby="certs-titulo">
      <div className="container certs-inner">
        <h2 id="certs-titulo">Reconhecimentos</h2>
        <ul>
          {CERTS.map((cert) => (
            <li key={cert}>{cert}</li>
          ))}
        </ul>
      </div>
    </section>
  );
}
