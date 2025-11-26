import { useState, useEffect } from 'react';
import axios from '../../utils/axios';
import ProductNav from '../../components/ProductNav/productnav';
import { useNavigate } from 'react-router-dom';
import Cover from '../../components/Cover/cover';
import CheckoutModal from '../../components/CheckoutModal/checkoutmodal';
import './order.css';

const Order = () => {
  const [orders, setOrders] = useState([]);
  const navigate = useNavigate();
  const [model, setModel] = useState(false);
  const [orderID, setOrderID] = useState('');
  const fetchOrders = async () => {
    try {
      const res = await axios.get('/order');
      setOrders(res.data);
    } catch (e) {
      console.log(e.message);
    }
  };

  const cancelOrder = async id => {
    try {
      const res = await axios.patch(`/order/cancel/${id}`);
      const cancelledOrder = res.data.order;

      if (
        cancelledOrder &&
        cancelledOrder.items &&
        cancelledOrder.paymentStatus == 'Paid'
      ) {
        for (const item of cancelledOrder.items) {
          await axios.patch(`/product/${item.product}/stock`, {
            stock: item.quantity,
            action: 'increase',
          });
        }
      }
      fetchOrders();
    } catch (e) {
      console.log(e.message);
    }
  };

  useEffect(() => {
    fetchOrders();
  }, [model]);

  return (
    <div className="order-page">
      <ProductNav />
      <Cover onDisplay={setModel} onModel={model} />
      <CheckoutModal onDisplay={setModel} onModel={model} orderID={orderID} />
      <div className="order-container">
        {orders.length === 0 ? (
          <div className="empty-orders">
            <p>You haven’t placed any orders yet.</p>
            <button
              className="shop-now-btn"
              onClick={() => navigate('/product')}
            >
              Shop Now
            </button>
          </div>
        ) : (
          orders.map(order => (
            <div className="order-card">
              <h2 className="order-total">Total: ₹{order.totalAmount}</h2>
              <p className={`order-status ${order.status.toLowerCase()}`}>
                Status: {order.status}
              </p>

              <div className="order-items">
                {order.items.map(item => (
                  <div key={item._id} className="order-item">
                    <img
                      src={item.product.image}
                      alt={item.product.title}
                      className="order-img"
                    />
                    <div className="order-details">
                      <h3>{item.product.title}</h3>
                      <p className="order-desc">{item.product.description}</p>
                      <p>Category: {item.product.category}</p>
                      <div className="stock-price">
                        <div className="product-price">
                          Price at Purchase: ₹{item.priceAtPurchase}
                        </div>
                        <div className="product-stock">
                          Qty: {item.quantity}
                        </div>
                      </div>
                    </div>
                  </div>
                ))}
              </div>
              <div className="cancel-btn">
                <button
                  style={{
                    display: order.status == 'Pending' ? 'block' : 'none',
                  }}
                  onClick={() => {
                    setModel(true);
                    setOrderID(order._id);
                  }}
                >
                  Proceed the Order
                </button>

                <button
                  style={{
                    display: order.status == 'Cancelled' ? 'none' : 'block',
                  }}
                  onClick={() => {
                    cancelOrder(order._id);
                  }}
                >
                  Cancel
                </button>
                <h3
                  style={{
                    display:
                      order.paymentStatus == 'Paid' &&
                      order.status !== 'Cancelled'
                        ? 'block'
                        : 'none',
                  }}
                >
                  PAYMENT COMPLETED
                </h3>
                <h3
                  style={{
                    display:
                      order.paymentStatus == 'Paid' &&
                      order.status == 'Cancelled'
                        ? 'block'
                        : 'none',
                  }}
                >
                  REFUND INITIATED
                </h3>
              </div>
            </div>
          ))
        )}
      </div>
    </div>
  );
};

export default Order;
