import { useState, useEffect } from 'react';
import axios from '../../utils/axios';
import { useNavigate } from 'react-router-dom';
import ProductNav from '../../components/ProductNav/productnav';
import './cart.css';
const Cart = () => {
  const [cart, setCart] = useState({ item: [], totalAmount: 0 });
  const [product, setProduct] = useState([]);
  const navigate = useNavigate();

  const fetchCart = async () => {
    try {
      const res = await axios.get('/cart');
      setCart(res.data);
      const res1 = await axios.get('/product');
      setProduct(res1.data);
    } catch (error) {
      console.error('Error fetching cart:', error);
    }
  };

  const onDecrement = async id => {
    try {
      const res = await axios.patch(`/cart/decrement/${id}`);
      fetchCart();
    } catch (error) {
      console.error('Error fetching cart:', error);
    }
  };

  const onIncrement = async id => {
    try {
      const res = await axios.patch(`/cart/add/${id}`);
      fetchCart();
    } catch (error) {
      console.error('Error fetching cart:', error);
    }
  };
  const onRemove = async () => {
    try {
      const res = await axios.patch('/cart/empty');
      fetchCart();
    } catch (error) {
      console.error('Error fetching cart:', error);
    }
  };
  const onDelete = async id => {
    try {
      const res = await axios.patch(`/cart/remove/${id}`);
      fetchCart();
    } catch (error) {
      console.error('Error fetching cart:', error);
    }
  };
  const onOrder = async () => {
    try {
      console.log(product);
      for (let i of cart.item) {
        if (i.quantity > i.product.stock) {
          alert(
            `Only ${i.product.stock} units available for "${i.product.title}". Please adjust quantity.`
          );
          return;
        }
        if (i.product.stock === 0) {
          alert(
            `"${i.product.title}" is out of stock. Remove it from cart to continue.`
          );
          return;
        }
      }
      const res = await axios.post('/order/from-cart');
      navigate('/order');
    } catch (error) {
      console.error('Error fetching cart:', error);
    }
  };

  useEffect(() => {
    fetchCart();
  }, []);

  return (
    <div className="cart-page">
      <ProductNav />
      <div className="cart-container">
        <h1 className="cart-title">Your Shopping Cart</h1>

        {cart.item.length === 0 ? (
          <div className="empty-cart">
            <p>Your cart is empty</p>
            <button className="shop-btn" onClick={() => navigate('/product')}>
              Continue Shopping
            </button>
          </div>
        ) : (
          <>
            <div className="cart-items">
              {cart.item.map(i => (
                <div
                  className="cart-item"
                  onClick={() => navigate(`/product/${i.product._id}`)}
                >
                  <img
                    src={i.product.image}
                    alt={i.product.title}
                    className="cart-img"
                  />
                  <div className="cart-details">
                    <h2>{i.product.title}</h2>
                    <p className="cart-price">₹{i.product.price}</p>
                    <div className="cart-qty">
                      <span>Qty:</span>

                      <button
                        onClick={e => {
                          e.stopPropagation();
                          onDecrement(i.product._id);
                        }}
                      >
                        -
                      </button>
                      <input type="number" value={i.quantity} readOnly />
                      <button
                        onClick={e => {
                          e.stopPropagation();
                          onIncrement(i.product._id);
                        }}
                      >
                        +
                      </button>
                    </div>
                    <button
                      className="cart-delete-btn"
                      onClick={e => {
                        e.stopPropagation();
                        onDelete(i.product._id);
                      }}
                    >
                      Delete
                    </button>
                  </div>
                </div>
              ))}
            </div>

            <div className="cart-summary">
              <h3>Total: ₹{cart.totalAmount}</h3>
              <button className="remove-btn" onClick={onRemove}>
                REMOVE
              </button>
              <button className="checkout-btn" onClick={onOrder}>
                Proceed to Checkout
              </button>
            </div>
          </>
        )}
      </div>
    </div>
  );
};

export default Cart;
