import { useEffect, useState } from 'react';
import { useNavigate } from 'react-router-dom';
import axios from '../../utils/axios';
import ProductNav from '../../components/ProductNav/productnav';
import { Heart, ShoppingBag, Trash2 } from 'lucide-react';
import { GridLoader } from 'react-spinners';
import './wishlist.css';

const Wishlist = () => {
  const [wishlist, setWishlist] = useState([]);
  const [loading, setLoading] = useState(true);
  const navigate = useNavigate();

  const fetchWishlist = async () => {
    try {
      const res = await axios.get('/wishlist');
      setWishlist(res.data.items || []);
    } catch (err) {
      console.log(err.message);
    } finally {
      setLoading(false);
    }
  };

  const handleRemove = async id => {
    try {
      await axios.patch(`/wishlist/remove/${id}`);
      fetchWishlist();
    } catch (err) {
      console.log(err.message);
    }
  };

  const handleMoveToCart = async id => {
    try {
      await axios.patch(`/cart/add/${id}`);
      await axios.patch(`/wishlist/remove/${id}`);
      fetchWishlist();
      navigate('/cart')
    } catch (err) {
      console.log(err.message);
    }
  };

  useEffect(() => {
    fetchWishlist();
  }, []);

  if (loading)
    return (
      <div className="wishlist-loader">
        <GridLoader size={25} />
      </div>
    );

  return (
    <div className="wishlist-page">
      <ProductNav />
      <h2 className="wishlist-title">My Wishlist</h2>

      {wishlist.length === 0 ? (
        <div className="wishlist-empty">
          <Heart size={40} strokeWidth={1.5} />
          <p>Your wishlist is empty.</p>
          <button onClick={() => navigate('/product')}>
            Continue Shopping
          </button>
        </div>
      ) : (
        <div className="wishlist-container">
          {wishlist.map(({ product }) => (
            <div key={product._id} className="wishlist-card">
              <div
                className="wishlist-img-wrapper"
                onClick={() => navigate(`/product/${product._id}`)}
              >
                <img src={product.image} alt={product.title} />
              </div>

              <div className="wishlist-info">
                <h3>{product.title}</h3>
                <p>₹{product.price}</p>
              </div>

              <div className="wishlist-actions">
                <button
                  className="wishlist-btn add-btn"
                  onClick={() => handleMoveToCart(product._id)}
                >
                  <ShoppingBag size={16} /> Move to Bag
                </button>
                <button
                  className="wishlist-btn remove-btn"
                  onClick={() => handleRemove(product._id)}
                >
                  <Trash2 size={16} /> Remove
                </button>
              </div>
            </div>
          ))}
        </div>
      )}
    </div>
  );
};

export default Wishlist;
