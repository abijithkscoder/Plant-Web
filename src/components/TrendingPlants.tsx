import { useMemo } from "react";
import "./TrendingPlants.css";
import { TRENDY_PLANTS } from "../data/plants";
import { IoBagHandleOutline } from "react-icons/io5";

export default function TrendingPlants() {
  const items = useMemo(() => TRENDY_PLANTS, []);

  return (
    <section className="trendy-section section-padding">
      <div className="container">
        {/* Bracketed Title */}
        <div className="bracket-title-container">
          <h2 className="section-title">Our Trendy plants</h2>
        </div>

        <div className="trendy-list">
          {items.map((item, index) => {
            const isImageLeft = index % 2 === 0;

            return (
              <div
                key={item.id}
                className={`trendy-card glass-panel ${isImageLeft ? "image-left" : "image-right"}`}
              >
                {/* Image Part */}
                <div className="trendy-image-part">
                  <img src={item.image} alt={item.title} className="trendy-img" />
                </div>

                {/* Text Part */}
                <div className="trendy-text-part">
                  <h3 className="trendy-card-title">{item.title}</h3>
                  <p className="trendy-card-desc">{item.description}</p>
                  
                  <div className="trendy-card-price">{item.price}</div>

                  <div className="trendy-card-actions">
                    <button type="button" className="btn-explore">
                      Explore
                    </button>
                    <button type="button" className="btn-cart-square" aria-label="Add to cart">
                      <IoBagHandleOutline />
                    </button>
                  </div>
                </div>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
