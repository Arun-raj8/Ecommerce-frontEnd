import "./footer.css";
import { Link } from "react-router-dom";

const Footer = () => {
  return (
    <footer className="lux-footer">
      <div className="footer-top">
        <h2 className="footer-logo">NovaCart</h2>
        <p className="footer-tagline">
          A NEW WAY OF SHOPPING
        </p>
      </div>

      <div className="footer-links">
        <div>
          <h4>Shop</h4>
          <Link to="/Fashion">Fashion</Link>
          <Link to="/Electronics">Electronics</Link>
          <Link to="/collectibles">Collectibles</Link>
          <Link to="/limited">Limited Edition</Link>
        </div>

        <div>
          <h4>Support</h4>
          <Link to="/contact">Contact Us</Link>
          <Link to="/shipping">Shipping & Delivery</Link>
          <Link to="/returns">Returns & Refunds</Link>
          <Link to="/faq">FAQ</Link>
        </div>

        <div>
          <h4>Company</h4>
          <Link to="/about">About</Link>
          <Link to="/careers">Careers</Link>
          <Link to="/privacy">Privacy Policy</Link>
          <Link to="/terms">Terms & Conditions</Link>
        </div>

        <div>
          <h4>Stay Inspired</h4>
          <p className="newsletter-text">Sign up for drops & new arrivals</p>
          <div className="newsletter-box">
            <input type="email" placeholder="Enter email" />
            <button>→</button>
          </div>
        </div>
      </div>

      <div className="footer-bottom">
        <p>© 2025 NovaCart. All rights reserved.</p>
      </div>
    </footer>
  );
};

export default Footer;
