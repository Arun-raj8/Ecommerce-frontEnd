import { useEffect, useState } from 'react';
import './checkoutmodal.css';
import axios from '../../utils/axios';
import { X, Plus, ArrowLeft } from 'lucide-react';
import Cover from '../Cover/cover';

const CheckoutModal = ({ onModel, onDisplay, orderID }) => {
  const [step, setStep] = useState('address');
  const [userId, setUserId] = useState('');
  const [addresses, setAddresses] = useState([]);
  const [selectedAddress, setSelectedAddress] = useState(null);
  const [newAddress, setNewAddress] = useState({
    houseName: '',
    city: '',
    pincode: '',
  });
  const [showNewAddress, setShowNewAddress] = useState(false);
  const [selectedPayment, setSelectedPayment] = useState('cod');
  const [cardDetails, setCardDetails] = useState({
    number: '',
    expiry: '',
    cvv: '',
  });

  const fetchUser = async () => {
    try {
      const res = await axios.get('/user');
      const user = res.data;
      setUserId(user._id);
      setAddresses(user.address);
      if (user.address?.length) setSelectedAddress(user.address[0]);
    } catch (error) {
      console.error('Error fetching user data:', error);
    }
  };

  const handleAddAddress = async () => {
    try {
      const res = await axios.patch(`/users/${userId}/address`, newAddress);
      if (res.status === 200) {
        alert('Address added successfully!');
        fetchUser();
        setShowNewAddress(false);
        setNewAddress({
          fullName: '',
          houseName: '',
          city: '',
          pincode: '',
          phoneNumber: '',
        });
      }
    } catch (error) {
      console.error('Error adding address:', error);
    }
  };

  const handleNext = async (orderStatus, paymentStatus) => {
    if (step === 'address') {
      if (!selectedAddress) return alert('Please select an address.');
      setStep('payment');
    } else if (step === 'payment') {
      try {
        const res = await axios.patch(`/order/details/${orderID}`, {
          paymentStatus,
          shippingAddress: selectedAddress,
          status: orderStatus,
        });

        const order = res.data.order;
        for (const item of order.items) {
          await axios.patch(`/product/${item.product}/stock`, {
            stock: item.quantity,
            action: 'decrease',
          });
        }

        alert('Order placed successfully!');
        setStep('address');
        onDisplay(false);
      } catch (error) {
        console.error('Order error:', error);
      }
    }
  };

  useEffect(() => {
    fetchUser();
  }, []);

  return (
    <>
      <Cover onDisplay={onDisplay} onModel={onModel} />

      <div
        className="checkout-modal"
        style={{ display: onModel ? 'block' : 'none' }}
      >
        <button className="close-btn" onClick={() => onDisplay(false)}>
          <X size={22} />
        </button>

        <div className="step-indicator">
          <div className={`step ${step === 'address' ? 'active' : ''}`}>
            1. Address
          </div>
          <div className={`step ${step === 'payment' ? 'active' : ''}`}>
            2. Payment
          </div>
        </div>

        {step === 'address' && (
          <div className="modal-section">
            <h2 className="section-title">Select Delivery Address</h2>

            <div className="address-list">
              {addresses.map(addr => (
                <label
                  className={`address-card ${
                    selectedAddress === addr ? 'selected' : ''
                  }`}
                  onClick={() => setSelectedAddress(addr)}
                >
                  <input
                    type="radio"
                    name="address"
                    checked={selectedAddress === addr}
                    onChange={() => setSelectedAddress(addr)}
                  />
                  <div className="address-info">
                    <h4>{addr.fullName}</h4>
                    <p>
                      {addr.houseName}, {addr.city} - {addr.pincode}
                    </p>
                    <p>{addr.phoneNumber}</p>
                  </div>
                </label>
              ))}
            </div>

            {showNewAddress ? (
              <div className="new-address-form">
                <input
                  type="text"
                  placeholder="House Name"
                  value={newAddress.houseName}
                  onChange={e =>
                    setNewAddress({ ...newAddress, houseName: e.target.value })
                  }
                />
                <input
                  type="text"
                  placeholder="City"
                  value={newAddress.city}
                  onChange={e =>
                    setNewAddress({ ...newAddress, city: e.target.value })
                  }
                />
                <input
                  type="text"
                  placeholder="Pincode"
                  value={newAddress.pincode}
                  onChange={e =>
                    setNewAddress({ ...newAddress, pincode: e.target.value })
                  }
                />

                <div className="address-btns">
                  <button className="add-btn-modal" onClick={handleAddAddress}>
                    Save
                  </button>
                  <button
                    className="cancel-btn-modal"
                    onClick={() => setShowNewAddress(false)}
                  >
                    Cancel
                  </button>
                </div>
              </div>
            ) : (
              <button
                className="add-address-btn"
                onClick={() => setShowNewAddress(true)}
              >
                <Plus size={16} /> Add New Address
              </button>
            )}

            <button className="next-btn" onClick={handleNext}>
              Continue to Payment →
            </button>
          </div>
        )}

        {step === 'payment' && (
          <div className="modal-section">
            <div className="payment-header">
              <button className="back-btn" onClick={() => setStep('address')}>
                <ArrowLeft size={18} /> Back
              </button>
              <h2 className="section-title">Select Payment Method</h2>
            </div>

            <div className="payment-options">
              <label
                className={`payment-option ${
                  selectedPayment === 'cod' ? 'selected' : ''
                }`}
              >
                <input
                  type="radio"
                  name="payment"
                  checked={selectedPayment === 'cod'}
                  onChange={() => setSelectedPayment('cod')}
                />
                Cash on Delivery
              </label>
              <label
                className={`payment-option ${
                  selectedPayment === 'card' ? 'selected' : ''
                }`}
              >
                <input
                  type="radio"
                  name="payment"
                  checked={selectedPayment === 'card'}
                  onChange={() => setSelectedPayment('card')}
                />
                Credit / Debit Card
              </label>
              <label
                className={`payment-option ${
                  selectedPayment === 'upi' ? 'selected' : ''
                }`}
              >
                <input
                  type="radio"
                  name="payment"
                  checked={selectedPayment === 'upi'}
                  onChange={() => setSelectedPayment('upi')}
                />
                UPI / NetBanking
              </label>
            </div>

            {selectedPayment === 'card' && (
              <div className="card-section">
                <input
                  type="text"
                  placeholder="Card Number"
                  maxLength={16}
                  value={cardDetails.number}
                  onChange={e =>
                    setCardDetails({ ...cardDetails, number: e.target.value })
                  }
                />
                <div className="card-row">
                  <input
                    type="text"
                    placeholder="MM/YY"
                    maxLength={5}
                    value={cardDetails.expiry}
                    onChange={e =>
                      setCardDetails({ ...cardDetails, expiry: e.target.value })
                    }
                  />
                  <input
                    type="text"
                    placeholder="CVV"
                    maxLength={3}
                    value={cardDetails.cvv}
                    onChange={e =>
                      setCardDetails({ ...cardDetails, cvv: e.target.value })
                    }
                  />
                </div>
              </div>
            )}

            <button
              className="next-btn confirm"
              onClick={() => {
                const paymentStatus =
                  selectedPayment === 'cod' ? 'Pending' : 'Paid';
                handleNext('Order placed', paymentStatus);
              }}
            >
              Confirm Order
            </button>
          </div>
        )}
      </div>
    </>
  );
};

export default CheckoutModal;
