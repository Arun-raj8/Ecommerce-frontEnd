import { useEffect, useState } from 'react';
import ProductNav from '../../components/ProductNav/productnav';
import axios from '../../utils/axios';
import { useNavigate } from 'react-router-dom';
import DeleteModal from '../../components/DeleteModal/deletemodal';
import './profile.css';

const Profile = () => {
  const [user, setUser] = useState({});
  const [products, setProducts] = useState([]);
  const [modal, setModal] = useState(false);
  const [deleteId, setDeleteId] = useState(null);
  const navigate = useNavigate();

  const loadData = async () => {
    const userRes = await axios.get('/user');
    const productRes = await axios.get('/product/sold');
    setUser(userRes.data);
    setProducts(productRes.data);
  };

  const onDelete = async () => {
    await axios.delete(`/product/${deleteId}`);
    setModal(false);
    loadData();
  };

  useEffect(() => {
    loadData();
  }, []);

  return (
    <div className="page">
      <ProductNav />
      <DeleteModal onDisplay={setModal} onModel={modal} onDelete={onDelete} />

      <div className="container">

        <div className="left">
          <div className="userBox">
            <div className="avatar">
              <span>{user.firstName?.[0]}</span>
            </div>
            <h2>{user.firstName} {user.lastName}</h2>
            <p className="email">{user.email}</p>
          </div>

          <div className="infoBox">
            <p><strong>Phone:</strong> {user.phoneNumber}</p>
            {user.address && user.address.length > 0 && (
              <>
                <p><strong>House:</strong> {user.address[0].houseName}</p>
                <p><strong>City:</strong> {user.address[0].city}</p>
                <p><strong>Pincode:</strong> {user.address[0].pincode}</p>
              </>
            )}
          </div>

          <div className="btnBox">
            <button onClick={() => navigate('/order')}>Orders</button>
            <button onClick={() => navigate('/wishlist')}>Wishlist</button>
            <button onClick={() => navigate('/cart')}>Cart</button>
          </div>
        </div>

        <div className="right">
          <div className="topBar">
            <h2>Product you kept for sale</h2>
            <button onClick={() => navigate('/addproduct')}>+ Add Product</button>
          </div>

          <div className="scrollBox">
            <div className="grid">
              {products.map(item => (
                <div className="card" key={item._id}>
                  <img src={item.image} alt={item.title} />
                  <div className="cardInfo">
                    <h3>{item.title}</h3>
                    <p className="price">₹{item.price}</p>
                    <div className="actions">
                      <button className="edit" onClick={() => navigate(`/editproduct/${item._id}`)}>Edit</button>
                      <button className="delete" onClick={() => { setDeleteId(item._id); setModal(true); }}>Delete</button>
                    </div>
                  </div>
                </div>
              ))}

              {products.length === 0 && (
                <p className="empty">No products listed.</p>
              )}
            </div>
          </div>
        </div>

      </div>
    </div>
  );
};

export default Profile;
