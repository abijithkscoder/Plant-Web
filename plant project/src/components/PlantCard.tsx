import "./PlantCard.css";
import { IoBagHandleOutline } from "react-icons/io5";

interface PlantCardProps {
  id: string;
  name: string;
  description: string;
  price: string;
  image: string;
  onAddToCart?: (id: string) => void;
}

export default function PlantCard({
  id,
  name,
  description,
  price,
  image,
  onAddToCart,
}: PlantCardProps) {
  return (
    <div className="plant-card glass-panel">
      <div className="card-image-wrapper">
        <img src={image} alt={name} className="card-img" />
      </div>
      
      <div className="card-body">
        <h3 className="card-title">{name}</h3>
        <p className="card-desc">{description}</p>
        
        <div className="card-footer">
          <span className="card-price">{price}</span>
          <button
            type="button"
            className="btn-card-cart"
            onClick={() => onAddToCart && onAddToCart(id)}
            aria-label={`Add ${name} to cart`}
          >
            <IoBagHandleOutline />
          </button>
        </div>
      </div>
    </div>
  );
}
