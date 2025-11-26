import Footer from '../../components/Footer/footer';
import { useNavigate } from 'react-router-dom';
import ProductNav from '../../components/ProductNav/productnav';
import './landing.css';
import axios from '../../utils/axios';
import { useEffect, useState } from 'react';

const Landing = () => {
  const navigate = useNavigate();
  const [newArrivals, setNewArrivals] = useState([]);

  useEffect(() => {
    const fetchNewArrivals = async () => {
      try {
        const res = await axios.get('/landing-new-arrivals');
        setNewArrivals(res.data);
      } catch (err) {
        console.log(err);
      }
    };
    fetchNewArrivals();
  }, []);

  return (
    <div className="landing">
      <ProductNav />

      <div className="hero-section" id="hero">
        <div className="hero-left">
          <p className="hero-subtitle">Where Everyday Meets Extraordinary!</p>
          <p className="hero-description">
            Explore premium essentials crafted for modern living — trusted
            brands, curated collections, and timeless quality to elevate every
            moment.
          </p>

          <div className="cta-buttons">
            <button
              className="btn-primary"
              onClick={() => navigate('/sign-up')}
            >
              Get Started
            </button>
            <button className="btn-outline" onClick={() => navigate('/login')}>
              Login
            </button>
            <button
              className="btn-explore"
              onClick={() => navigate('/product')}
            >
              Explore Store
            </button>
          </div>
        </div>

        <div className="hero-right">
          <div className="floating-product">
            <img src="/box.png" alt="Product" />
          </div>
        </div>
      </div>

      <div className="feature-strip">
        <span>• Fast Delivery Across India</span>
        <span>• Trusted Brands & Verified Sellers</span>
        <span>• Secure Payments & Easy Returns</span>
      </div>

      <div className="editorial-section">
        <img src="/promo1.jpg" alt="Promo" />
        <div className="editorial-text">
          <h2>Elegance in Every Choice</h2>
          <p>
            From tech to lifestyle, discover thoughtfully curated pieces
            designed to inspire your everyday routine with beauty and purpose.
          </p>
          <button
            className="learn-more-btn"
            onClick={() => navigate('/product')}
          >
            Browse Collection →
          </button>
        </div>
      </div>

      <div className="brands-section">
        <h2>Premium Brands We Host</h2>
        <p className="brand-subtext">
          Curated luxury labels trusted worldwide — elegance meets innovation.
        </p>

        <div className="brand-divider"></div>

        <div className="brand-grid">
          <div className="brand-card">
            <img src="/apple.png" alt="Apple" />
          </div>
          <div className="brand-card">
            <img src="/gucci.png" alt="Gucci" />
          </div>
          <div className="brand-card">
            <img src="/samsung.png" alt="Samsung" />
          </div>
          <div className="brand-card">
            <img src="/zara.png" alt="Zara" />
          </div>
          <div className="brand-card">
            <img src="/nike.png" alt="Nike" />
          </div>
          <div className="brand-card">
            <img src="/fendicasa.png" alt="Fendi Casa" />
          </div>
        </div>
      </div>

      <div className="arrivals-section">
        <h2>New Arrivals</h2>
        <div className="arrival-grid">
          {newArrivals.map(item => (
            <div key={item._id} className="arrival-card">
              <img src={item.image} alt={item.name} />
              <h4>{item.name}</h4>
              <p>₹{item.price}</p>
              <button className="arrival-btn">Add to Cart →</button>
            </div>
          ))}
        </div>
      </div>

      <div className="categories-section">
        <h2>Shop Categories</h2>
        <div className="category-grid">
          <div className="category-card">Electronics</div>
          <div className="category-card">Fashion & Accessories</div>
          <div className="category-card">Home & Living</div>
          <div className="category-card">Beauty & Wellness</div>
          <div className="category-card">Sports & Fitness</div>
          <div className="category-card">Books & Stationery</div>
          <div className="category-card">Toys & Games</div>
          <div className="category-card">Automotive Essentials</div>
        </div>
      </div>

      <div className="newsletter-section">
        <h2>Join NovaClub</h2>
        <p>
          Exclusive offers, early access, and curated picks — straight to your
          inbox.
        </p>
        <div className="newsletter-row">
          <input type="email" placeholder="Email Address" />
          <button className="newsletter-btn">Subscribe</button>
        </div>
      </div>

      <Footer />
    </div>
  );
};

export default Landing;
