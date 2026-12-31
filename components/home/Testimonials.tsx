import { Star } from "lucide-react";
import SectionHeader from "../ui/SectionHeader";
import { getReviews } from "../../lib/reviews";

export default function Testimonials() {
  const reviews = getReviews(3);

  return (
    <section className="section section--butter" id="depoimentos" aria-label="Depoimentos">
      <div className="container">
        <SectionHeader title="Quem já deixa a roupa com a gente" />
        <ul className="reviews">
          {reviews.map((review) => (
            <li className="review" key={review.id}>
              <div className="review-stars" role="img" aria-label={`Nota ${review.rating} de 5`}>
                {Array.from({ length: 5 }).map((_, i) => (
                  <Star key={i} size={18} fill={i < review.rating ? "currentColor" : "none"} aria-hidden />
                ))}
              </div>
              <blockquote>{review.text}</blockquote>
              <p className="review-author">
                <strong>{review.name}</strong>
                <span>{review.role}</span>
              </p>
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}
