import { NextRequest, NextResponse } from "next/server";
import { addReview, getReviews } from "../../../lib/reviews";

export async function GET(request: NextRequest) {
  const limitParam = request.nextUrl.searchParams.get("limit");
  const limit = limitParam ? Number(limitParam) : undefined;

  if (limit !== undefined && (!Number.isInteger(limit) || limit <= 0)) {
    return NextResponse.json(
      { error: "O parâmetro 'limit' deve ser um inteiro positivo." },
      { status: 400 }
    );
  }

  return NextResponse.json({ reviews: getReviews(limit) });
}

export async function POST(request: NextRequest) {
  const body = await request.json().catch(() => null);

  if (!body || typeof body !== "object") {
    return NextResponse.json(
      { error: "Corpo da requisição inválido." },
      { status: 400 }
    );
  }

  const { name, role, rating, text } = body as Record<string, unknown>;

  if (typeof name !== "string" || !name.trim()) {
    return NextResponse.json({ error: "'name' é obrigatório." }, { status: 400 });
  }
  if (typeof text !== "string" || !text.trim()) {
    return NextResponse.json({ error: "'text' é obrigatório." }, { status: 400 });
  }
  if (typeof rating !== "number" || !Number.isInteger(rating) || rating < 1 || rating > 5) {
    return NextResponse.json(
      { error: "'rating' deve ser um inteiro entre 1 e 5." },
      { status: 400 }
    );
  }

  const review = addReview({
    name: name.trim(),
    role: typeof role === "string" && role.trim() ? role.trim() : "Cliente",
    rating,
    text: text.trim(),
  });

  return NextResponse.json({ review }, { status: 201 });
}
