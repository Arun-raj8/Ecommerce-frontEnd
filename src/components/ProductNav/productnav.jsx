import { Link, useNavigate } from 'react-router-dom';
import { useState } from 'react';
import categories from '../../utils/catagories';
import { X } from 'lucide-react';
import './productnav.css';

const ProductNav = ({ searching }) => {
  const navigate = useNavigate();
  const [activeMenu, setActiveMenu] = useState(null);
  const [searchValue, setSearch] = useState('');
  const goToSubCategory = (main, sub) => {
    navigate(`/product/${main}/${sub}`);
    setActiveMenu(null);
  };

  return (
    <nav className="main-nav">
      <div className="nav-left">
        <Link to="/" className="brand">
          NovaCart
        </Link>

        <ul className="nav-menu">
          <li>
            <button
              className="shop-all-btn"
              onClick={() => navigate('/product')}
            >
              Shop All
            </button>
          </li>

          {Object.keys(categories).map(cat => (
            <li
              onMouseEnter={() => setActiveMenu(cat)}
              onMouseLeave={() => setActiveMenu(null)}
              className="nav-item"
            >
              <span className="menu-title">{cat}</span>

              {activeMenu === cat && (
                <div
                  className="mega-menu"
                  onMouseEnter={() => setActiveMenu(cat)}
                  onMouseLeave={() => setActiveMenu(null)}
                >
                  {categories[cat].map(sub => (
                    <button
                      className="mega-menu-item"
                      onClick={() => goToSubCategory(cat, sub)}
                    >
                      {sub}
                    </button>
                  ))}
                </div>
              )}
            </li>
          ))}
        </ul>
      </div>

      <div className="nav-search">
        <i className="fa-solid fa-magnifying-glass"></i>
        <input
          value={searchValue}
          type="text"
          placeholder="Search for products, brands & more"
          onChange={e => {
            const value = e.target.value;
            setSearch(value);
            searching(`&title=${value}`);
          }}
        />
        <X
          size={22}
          className="clear-icon"
          onClick={() => {
            setSearch('');
            searching('');
          }}
        />
      </div>

      <div className="nav-right">
        <div className="nav-icon" onClick={() => navigate('/profile')}>
          <i className="fa-regular fa-user"></i> <span>Profile</span>
        </div>

        <div className="nav-icon" onClick={() => navigate('/order')}>
          <i className="fa-solid fa-box"></i> <span>Orders</span>
        </div>

        <div className="nav-icon" onClick={() => navigate('/cart')}>
          <i className="fa-solid fa-bag-shopping"></i> <span>Cart</span>
        </div>
        <div className="nav-icon" onClick={() => navigate('/wishlist')}>
          <i className="fa-regular fa-heart"></i> <span>wishlist</span>
        </div>

        <div
          className="nav-icon"
          onClick={() => {
            localStorage.removeItem('token');
            navigate('/login');
          }}
        >
          <i className="fa-solid fa-right-from-bracket logout-icon"></i>
          <span>Logout</span>
        </div>
      </div>
    </nav>
  );
};

export default ProductNav;
