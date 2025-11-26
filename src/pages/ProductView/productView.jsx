import { useParams, useNavigate } from 'react-router-dom';
import axios from '../../utils/axios';
import ProductNav from '../../components/ProductNav/productnav';
import Cover from '../../components/Cover/cover';
import DeleteModal from '../../components/DeleteModal/deletemodal';
import { useEffect, useState } from 'react';
import { Heart } from 'lucide-react';
import './productView.css';

const ProductView = () => {
  const navigate = useNavigate();
  const { id } = useParams();
  const [product, setProduct] = useState({});
  const [wishlist, setWishlist] = useState([]);
  const [model, setModel] = useState(false);
  const [deleteId, setDeleteId] = useState(null);

  const fetchData = async () => {
    try {
      const res1 = await axios.get(`/product/${id}`);
      const res2 = await axios.get('/wishlist');
      setProduct(res1.data);
      setWishlist(res2.data.items?.map(i => i.product._id) || []);
    } catch (err) {
      console.log(err.message);
    }
  };

  const onDelete = async id => {
    try {
      await axios.delete(`/product/${id}`);
      navigate('/product');
    } catch (e) {
      console.log(e.message);
    }
  };

  const onCartAdd = async id => {
    try {
      await axios.patch(`/cart/add/${id}`);
    } catch (e) {
      console.log(e.message);
    }
  };

  const onBuy = async id => {
    try {
      await axios.post('/order', { productId: id });
      navigate('/order');
    } catch (e) {
      console.log(e.message);
    }
  };

  const onWishlistToggle = async (id, canBuy) => {
    try {
      if (canBuy) {
        if (wishlist.includes(id)) {
          await axios.patch(`/wishlist/remove/${id}`);
          setWishlist(prev => prev.filter(pid => pid !== id));
        } else {
          await axios.patch(`/wishlist/add/${id}`);
          setWishlist(prev => [...prev, id]);
        }
      }
    } catch (e) {
      console.log(e.message);
    }
  };

  useEffect(() => {
    fetchData();
  }, []);

  return (
    <div className="view-page">
      <ProductNav />
      <Cover onDisplay={setModel} onModel={model} />
      <DeleteModal
        onDisplay={setModel}
        onModel={model}
        deleteId={deleteId}
        onDelete={onDelete}
      />

      <div className="view-container">
        <div className="view-image-section">
          <div className="wishlist-heart" >
            <Heart
              size={25}
              onClick={() => onWishlistToggle(product._id, product.canBuy)}
              className={wishlist.includes(product._id) ? 'filled-heart' : ''}
            />
          </div>
          <img src={product.image} alt={product.title} />
        </div>

        <div className="view-details-section">
          <h1 className="product-title">{product.title}</h1>
          <p className="product-category">
            {product.mainCategory} → {product.subCategory}
          </p>
          <p className="product-description">{product.description}</p>
          <p className="product-price">₹{product.price}</p>
          <p
            className={`product-stock ${
              product.stock > 0 ? 'in-stock' : 'out-stock'
            }`}
          >
            {product.stock > 0 ? 'IN STOCK' : 'OUT OF STOCK'}
          </p>

          <div className="product-buttons">
            {product.canBuy ? (
              <>
                <button
                  className="btn-add-cart"
                  onClick={() => onCartAdd(product._id)}
                >
                  ADD TO BAG
                </button>
                <button
                  className="btn-buy-now"
                  style={{ display: product.stock > 0 ? 'block' : 'none' }}
                  onClick={() => onBuy(product._id)}
                >
                  BUY NOW
                </button>
              </>
            ) : (
              <>
                <button
                  className="btn-edit"
                  onClick={() => navigate(`/editproduct/${product._id}`)}
                >
                  EDIT
                </button>
                <button
                  className="btn-delete"
                  onClick={() => {
                    setDeleteId(product._id);
                    setModel(true);
                  }}
                >
                  DELETE
                </button>
              </>
            )}
          </div>
        </div>
      </div>
    </div>
  );
};

export default ProductView;
