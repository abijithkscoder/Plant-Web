import { useMemo } from "react";
import "./CustomerReview.css";
import TestimonialCard from "./TestimonialCard";
import { REVIEWS_DATA } from "../data/testimonials";

export default function CustomerReview() {
  const reviewsList = useMemo(() => REVIEWS_DATA, []);

  return (
    <section className="reviews-section section-padding">
      <div className="container">
        {/* Bracketed Title */}
        <div className="bracket-title-container">
          <h2 className="section-title">Customer Review</h2>
        </div>

        <div className="reviews-grid">
          {reviewsList.map((rev) => (
            <div key={rev.id} className="review-item">
              <TestimonialCard
                id={rev.id}
                name={rev.name}
                rating={rev.rating}
                review={rev.review}
                avatar={rev.avatar}
              />
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
