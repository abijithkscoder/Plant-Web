import "./HeroBanner.css";
import heroImg from "../assets/images/hero.jpg";
import plantImg from "../assets/images/image1.png";
import { AiFillStar } from "react-icons/ai";
import { IoPlayCircleOutline } from "react-icons/io5";

export default function HeroBanner() {
  return (
    <section className="hero-section">
      <div className="container hero-container">
        {/* Left Side Column */}
        <div className="hero-left">
          <h1 className="hero-title">Earth’s Exhale</h1>
          <p className="hero-paragraph">
            "Earth Exhale" symbolizes the purity and vitality of the Earth's natural environment and its essential role in sustaining life.
          </p>

          <div className="hero-actions">
            <button type="button" className="btn-buy-now">
              Buy Now
            </button>
            <button type="button" className="btn-live-demo">
              <IoPlayCircleOutline className="play-icon" /> Live Demo...
            </button>
          </div>

          {/* Floating testimonial bubble */}
          <div className="hero-testimonial-bubble glass-panel">
            <img
              src="https://images.unsplash.com/photo-1534528741775-53994a69daeb?w=80&fit=crop&q=80"
              alt="Ronnie Hamill"
              className="bubble-avatar"
            />
            <div className="bubble-content">
              <div className="bubble-meta">
                <h4 className="bubble-name">Ronnie Hamill</h4>
                <div className="bubble-rating">
                  {Array.from({ length: 5 }).map((_, i) => (
                    <AiFillStar key={i} className="bubble-star-icon" />
                  ))}
                </div>
              </div>
              <p className="bubble-text">
                I can't express how thrilled I am with my new natural plants! They bring such a fresh and vibrant energy to my home.
              </p>
            </div>
          </div>
        </div>

        {/* Right Side Column */}
        <div className="hero-right">
          <div className="featured-slider-card glass-panel">
            <div className="slider-image-wrapper">
              <img src={plantImg} alt="Aglaonema plant" className="slider-img" />
            </div>
            
            <div className="slider-info">
              <span className="slider-category">Indoor Plant</span>
              <h3 className="slider-title">Aglaonema plant</h3>
              
              <div className="slider-footer">
                <button type="button" className="btn-buy-now-sm">
                  Buy Now
                </button>
                <span className="slider-arrow">›</span>
              </div>

              {/* Slide dots indicators */}
              <div className="slider-indicators">
                <span className="dot active"></span>
                <span className="dot"></span>
                <span className="dot"></span>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}