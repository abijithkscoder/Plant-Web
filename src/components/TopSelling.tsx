import { useMemo } from "react";
import "./TopSelling.css";
import PlantCard from "./PlantCard";
import { TOP_SELLING_PLANTS } from "../data/plants";

export default function TopSelling() {
  const plantsList = useMemo(() => TOP_SELLING_PLANTS, []);

  const handleAddToCart = (id: string) => {
    console.log(`Added top seller plant ${id} to cart`);
  };

  return (
    <section className="topselling-section section-padding">
      <div className="container">
        {/* Bracketed Title */}
        <div className="bracket-title-container">
          <h2 className="section-title">Our Top Selling Plants</h2>
        </div>

        {/* 3-Column Responsive Grid */}
        <div className="topselling-grid">
          {plantsList.map((plant) => (
            <div key={plant.id} className="topselling-item">
              <PlantCard
                id={plant.id}
                name={plant.name}
                description={plant.description}
                price={plant.price}
                image={plant.image}
                onAddToCart={handleAddToCart}
              />
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
