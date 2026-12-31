const STATS = [
  { value: "8 anos", label: "de história em Areado" },
  { value: "+5.000", label: "clientes atendidos" },
  { value: "+120 mil", label: "peças lavadas" },
  { value: "98%", label: "de satisfação" },
];

export default function StatsStrip() {
  return (
    <section className="stats" aria-label="Nossos números">
      <dl className="container stats-grid">
        {STATS.map((stat) => (
          <div key={stat.label}>
            <dt>{stat.label}</dt>
            <dd>{stat.value}</dd>
          </div>
        ))}
      </dl>
    </section>
  );
}
