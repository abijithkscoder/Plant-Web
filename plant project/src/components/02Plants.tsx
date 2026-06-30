import "./02Plants.css";
import plantImg from "../assets/images/image1.png";

export default function FeaturedDuo() {
  return (
    <section className="o2-section section-padding">
      <div className="container">
        {/* Bracketed Title */}
        <div className="bracket-title-container">
          <h2 className="section-title">Our Best o2</h2>
        </div>

        {/* Banner container */}
        <div className="o2-banner glass-panel">
          {/* Left: Plant Image */}
          <div className="o2-image-part">
            <img src={plantImg} alt="Aglaonema plant" className="o2-img" />
          </div>

          {/* Right: Text Copy & Navigation */}
          <div className="o2-text-part">
            <h3 className="o2-title">
              We Have Small And Best O2 Plants Collection’s
            </h3>
            
            <p className="o2-paragraph">
              Oxygen-producing plants, often referred to as "O2 plants," are those that release oxygen into the atmosphere through the process of photosynthesis.
            </p>

            <p className="o2-paragraph">
              Many plants can help filter out pollutants and toxins from the air, such as formaldehyde, benzene, and trichloroethylene. This makes the air cleaner and healthier to breathe.
            </p>

            <div className="o2-footer">
              <button type="button" className="btn-o2-explore">
                Explore
              </button>
              
              <div className="o2-pagination">
                <button type="button" className="pag-btn" aria-label="Previous page">
                  &lt;
                </button>
                <span className="pag-text">01/04</span>
                <button type="button" className="pag-btn" aria-label="Next page">
                  &gt;
                </button>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
