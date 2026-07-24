import { Star } from "lucide-react";
import SectionHeader from "../ui/SectionHeader";
import { getReviews } from "../../lib/reviews";

function initials(name: string) {
  return name
    .split(" ")
    .filter(Boolean)
    .slice(0, 2)
    .map((part) => part[0])
    .join("")
    .toUpperCase();
}

export default function Testimonials() {
  const reviews = getReviews(6);

  return (
    <section className="section section--alt" id="depoimentos" aria-label="Depoimentos">
      <div className="container">
        <SectionHeader
          center
          badge="O que dizem sobre nós"
          title={<>Clientes que <span>confiam</span> em nós</>}
        />
        <div className="testimonials-grid">
          {reviews.map((review) => (
            <div className="testimonial-card" key={review.id}>
              <div className="testimonial-stars" aria-label={`${review.rating} de 5 estrelas`}>
                {Array.from({ length: 5 }).map((_, i) => (
                  <Star key={i} size={16} fill={i < review.rating ? "currentColor" : "none"} />
                ))}
              </div>
              <p className="testimonial-text">&quot;{review.text}&quot;</p>
              <div className="testimonial-author">
                <div className="testimonial-avatar">{initials(review.name)}</div>
                <div>
                  <div className="testimonial-name">{review.name}</div>
                  <div className="testimonial-role">{review.role}</div>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
