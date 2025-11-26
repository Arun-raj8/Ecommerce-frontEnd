import axios from '../../utils/axios';
import { useState, useEffect } from 'react';
import ProductNav from '../../components/ProductNav/productnav';
import ProductFilter from '../../components/ProductFilter/productfilter';
import Cover from '../../components/Cover/cover';
import Pagination from '../../components/Pagination/pagination';
import DeleteModal from '../../components/DeleteModal/deletemodal';
import { useNavigate } from 'react-router-dom';
import { Handbag, Trash, Pen, IndianRupee } from 'lucide-react';
import { GridLoader } from 'react-spinners';
import './product.css';

const Product = () => {
  const [product, setProduct] = useState([]);
  const [wishlist, setWishlist] = useState([]);
  const [squery, setSquery] = useState('');
  const [query, setQuery] = useState('');
  const [model, setModel] = useState(false);
  const [deleteId, setDeleteId] = useState(null);
  const [page, setPage] = useState(1);
  const [loading, setLoading] = useState(true);
  const navigate = useNavigate();

  const fetchData = async () => {
    try {
      const res1 = await axios.get(`/product?page=${page}&${squery}&${query}`);
      const res2 = await axios.get('/wishlist');
      setProduct(res1.data);
      setWishlist(res2.data.items?.map(i => i.product._id));
      setLoading(false);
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

  const onDelete = async id => {
    try {
      await axios.delete(`/product/${id}`);
      fetchData();
    } catch (e) {
      console.log(e.message);
    }
  };

  const onBuy = async (id, stock) => {
    try {
      if (stock > 0) {
        await axios.post('/order', { productId: id });
        navigate('/order');
      }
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
      } else {
        alert('its your product');
      }
    } catch (e) {
      console.log(e.message);
    }
  };

  useEffect(() => {
    fetchData();
  }, [query, squery, page]);

  if (loading)
    return (
      <div className="loader">
        <GridLoader size={25} />
      </div>
    );

  return (
    <div className="product-page">
      <ProductNav searching={setSquery} />

      <div className="product-layout">
        <div className="filter-section">
          <ProductFilter onFilter={setQuery} />
        </div>

        <div className="right-section">
          <Cover onDisplay={setModel} onModel={model} />
          <DeleteModal
            onDisplay={setModel}
            onModel={model}
            deleteId={deleteId}
            onDelete={onDelete}
          />

          <div className="product-container">
            {product.length > 0 ? (
              product.map(b => (
                <div
                  className="product-card"
                  onClick={() => navigate(`/product/${b._id}`)}
                >
                  <div className="img-wrapper">
                    <img src={b.image} alt={b.title} />
                    <div
                      className="wishlist-icon"
                      onClick={e => {
                        e.stopPropagation();
                        onWishlistToggle(b._id, b.canBuy);
                      }}
                    >
                      <i
                        className={
                          wishlist.includes(b._id)
                            ? 'fa-solid fa-heart filled'
                            : 'fa-regular fa-heart'
                        }
                      ></i>
                    </div>
                  </div>

                  <div className="product-info">
                    <h3 className="product-title">{b.title}</h3>
                    <p className="product-price">₹{b.price}</p>
                  </div>

                  <p className="product-stock">
                    {b.stock ? 'In Stock' : 'Currently Unavailable'}
                  </p>

                  <div className="product-actions">
                    {b.canBuy ? (
                      <>
                        <button
                          className="btn-cart"
                          onClick={e => {
                            e.stopPropagation();
                            onCartAdd(b._id);
                          }}
                        >
                          <Handbag size={16} /> Add to Cart
                        </button>
                        <button
                          className="btn-buy"
                          style={{ display: b.stock > 0 ? 'block' : 'none' }}
                          onClick={e => {
                            e.stopPropagation();
                            onBuy(b._id, b.stock);
                          }}
                        >
                          <IndianRupee size={16} /> Buy
                        </button>
                      </>
                    ) : (
                      <>
                        <button
                          className="btn-edit"
                          onClick={e => {
                            e.stopPropagation();
                            navigate(`/editproduct/${b._id}`);
                          }}
                        >
                          <Pen size={16} /> Edit
                        </button>
                        {/* <button
                          className="btn-delete"
                          onClick={e => {
                            e.stopPropagation();
                            setDeleteId(b._id);
                            setModel(true);
                          }}
                        >
                          <Trash size={16} /> Delete
                        </button> */}
                      </>
                    )}
                  </div>
                </div>
              ))
            ) : (
              <p className="no-products">No items found</p>
            )}
          </div>
          <Pagination page={page} setPage={setPage} />
        </div>
      </div>
    </div>
  );
};

export default Product;
