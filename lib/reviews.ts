import { getDb } from "./db";

export type Review = {
  id: number;
  name: string;
  role: string;
  rating: number;
  text: string;
  createdAt: string;
};

type ReviewRow = {
  id: number;
  name: string;
  role: string;
  rating: number;
  text: string;
  created_at: string;
};

const MOCK_REVIEWS: Omit<Review, "id">[] = [
  {
    name: "Maria Aparecida",
    role: "Plano Família · Cliente há 2 anos",
    rating: 5,
    text: "Serviço impecável! Minhas roupas voltaram com uma qualidade incrível. Cumpriram com o horário combinado sem interferir na qualidade do serviço. Recomendo demais!",
    createdAt: "2026-06-02",
  },
  {
    name: "Ricardo Santos",
    role: "Plano Premium · Cliente há 3 anos",
    rating: 5,
    text: "Uso o plano Premium e não consigo mais imaginar a vida sem. Coleta e entrega na minha casa e as roupas já vêm perfeitamente dobradas. Tudo perfeito, passadoria impecável. Vale cada centavo.",
    createdAt: "2026-05-18",
  },
  {
    name: "Carla Ferreira",
    role: "Serviço avulso · Cliente há 1 ano",
    rating: 5,
    text: "Precisei de serviço expresso às 18h e me atenderam! O terno chegou impecável para usar. Equipe super atenciosa e comprometida.",
    createdAt: "2026-05-02",
  },
  {
    name: "Fernando Oliveira",
    role: "Plano Duplo · Cliente há 8 meses",
    rating: 5,
    text: "Eu e minha esposa assinamos o plano duplo há 8 meses e nunca mais precisamos nos preocupar com roupa suja acumulando. Pontualidade impecável nas coletas.",
    createdAt: "2026-04-11",
  },
  {
    name: "Juliana Costa",
    role: "Plano Single · Cliente há 1 ano",
    rating: 4,
    text: "Muito satisfeita com o serviço. Só acho que o prazo padrão poderia ser um pouco mais rápido, mas a qualidade da lavagem compensa a espera.",
    createdAt: "2026-03-22",
  },
  {
    name: "Marcos Vinícius",
    role: "Atendimento empresarial · Cliente há 2 anos",
    rating: 5,
    text: "Contratamos para os uniformes da nossa clínica e o resultado é sempre consistente. Suporte rápido sempre que precisamos ajustar o volume do mês.",
    createdAt: "2026-02-14",
  },
  {
    name: "Patrícia Almeida",
    role: "Peças especiais · Cliente há 6 meses",
    rating: 5,
    text: "Mandei um edredom de casal que parecia impossível de salvar e voltou como novo. Cuidado e atenção com peças delicadas que fazem toda a diferença.",
    createdAt: "2026-01-30",
  },
  {
    name: "André Souza",
    role: "Plano Família · Cliente há 4 anos",
    rating: 5,
    text: "Cliente desde o início quase. Vi a lavanderia crescer e a qualidade nunca caiu — pelo contrário, só melhora a cada ano.",
    createdAt: "2025-12-05",
  },
];

function seedIfEmpty() {
  const db = getDb();
  const { count } = db
    .prepare("SELECT COUNT(*) as count FROM reviews")
    .get() as { count: number };

  if (count > 0) return;

  const insert = db.prepare(
    "INSERT INTO reviews (name, role, rating, text, created_at) VALUES (@name, @role, @rating, @text, @createdAt)"
  );

  for (const review of MOCK_REVIEWS) {
    insert.run(review);
  }
}

function rowToReview(row: ReviewRow): Review {
  return {
    id: row.id,
    name: row.name,
    role: row.role,
    rating: row.rating,
    text: row.text,
    createdAt: row.created_at,
  };
}

export function getReviews(limit?: number): Review[] {
  seedIfEmpty();
  const db = getDb();

  const rows = limit
    ? (db
        .prepare("SELECT * FROM reviews ORDER BY created_at DESC LIMIT ?")
        .all(limit) as ReviewRow[])
    : (db
        .prepare("SELECT * FROM reviews ORDER BY created_at DESC")
        .all() as ReviewRow[]);

  return rows.map(rowToReview);
}

export type NewReview = {
  name: string;
  role: string;
  rating: number;
  text: string;
};

export function addReview(data: NewReview): Review {
  seedIfEmpty();
  const db = getDb();

  const createdAt = new Date().toISOString().slice(0, 10);
  const result = db
    .prepare(
      "INSERT INTO reviews (name, role, rating, text, created_at) VALUES (@name, @role, @rating, @text, @createdAt)"
    )
    .run({ ...data, createdAt });

  return rowToReview(
    db
      .prepare("SELECT * FROM reviews WHERE id = ?")
      .get(result.lastInsertRowid) as ReviewRow
  );
}
