import "./Footer.css";
import logoImg from "../assets/icons/logo.png";

export default function Footer() {
  const handleSubscribe = (e: React.FormEvent) => {
    e.preventDefault();
    console.log("Subscribed successfully");
  };

  return (
    <footer className="footer section-padding">
      <div className="container footer-container">
        <div className="footer-grid">
          {/* Column 1: Brand Info */}
          <div className="footer-col brand-col">
            <div className="footer-logo">
              <img src={logoImg} className="logo-icon" alt="FloraVision Logo" />
              <span>FloraVision.</span>
            </div>
            
            <p className="footer-desc">
              From lush indoor greens to vibrant outdoor blooms, our plants are crafted to thrive and elevate your living environment.
            </p>

            <div className="social-links">
              <a href="#fb" className="social-link">FB</a>
              <a href="#tw" className="social-link">TW</a>
              <a href="#li" className="social-link">LI</a>
            </div>
          </div>

          {/* Column 2: Quick Links */}
          <div className="footer-col links-col">
            <h4 className="footer-title">Quick Link's</h4>
            <ul className="footer-links">
              <li><a href="#home">Home</a></li>
              <li><a href="#types">Type's Of plant's</a></li>
              <li><a href="#contact">Contact</a></li>
              <li><a href="#privacy">Privacy</a></li>
            </ul>
          </div>

          {/* Column 3: Newsletter */}
          <div className="footer-col newsletter-col">
            <h4 className="footer-title">For Every Update.</h4>
            <p className="newsletter-desc">
              Subscribe to our newsletter to receive the latest updates, care guides, and exclusive offers.
            </p>
            
            <form className="newsletter-form" onSubmit={handleSubscribe}>
              <input
                type="email"
                placeholder="Enter Email"
                required
                className="newsletter-input"
              />
              <button type="submit" className="newsletter-submit">
                SUBSCRIBE
              </button>
            </form>
          </div>
        </div>

        <div className="footer-bottom">
          <p className="copyright">
            FloraVision &copy; all right reserve
          </p>
        </div>
      </div>
    </footer>
  );
}
