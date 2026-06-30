import "./TestimonialCard.css";
import { AiFillStar } from "react-icons/ai";

export interface TestimonialProps {
  id: string;
  name: string;
  rating: number;
  review: string;
  avatar?: string;
}

export default function TestimonialCard({
  name,
  rating,
  review,
  avatar,
}: TestimonialProps) {
  const stars = Array.from({ length: 5 }, (_, i) => i < Math.floor(rating));

  return (
    <div className="testimonial-card glass-panel">
      <div className="testimonial-header">
        <img
          src={avatar || "https://images.unsplash.com/photo-1535713875002-d1d0cf377fde?w=80&fit=crop&q=80"}
          alt={name}
          className="user-avatar"
        />
        <div className="user-info">
          <h4 className="user-name">{name}</h4>
          <div className="testimonial-rating">
            {stars.map((_, index) => (
              <AiFillStar key={index} className="star-icon" />
            ))}
          </div>
        </div>
      </div>

      <p className="testimonial-text">{review}</p>
    </div>
  );
}
