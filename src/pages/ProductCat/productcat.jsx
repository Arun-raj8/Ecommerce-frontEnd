import { useEffect, useState } from 'react';
import axios from '../../utils/axios';
import ProductNav from '../../components/ProductNav/productnav';
import ProductFilter from '../../components/ProductFilter/productfilter';
import Pagination from '../../components/Pagination/pagination';
import { useParams, useNavigate } from 'react-router-dom';
import { Handbag, IndianRupee, Pen } from 'lucide-react';
import { GridLoader } from 'react-spinners';
import './productcat.css';

const ProductCat = () => {
  const { main, sub } = useParams();
  const [products, setProducts] = useState([]);
  const [wishlist, setWishlist] = useState([]);
  const [loading, setLoading] = useState(true);
  const [page, setPage] = useState(1);
  const [squery, setSquery] = useState('');
  const [query, setQuery] = useState('');
  const navigate = useNavigate();

  const fetchProducts = async () => {
    try {
      const res = await axios.get(
        `/product/${main}/${sub}?page=${page}&${squery}&${query}`
      );
      const res2 = await axios.get('/wishlist');
      setProducts(res.data);
      setLoading(false);
      setWishlist(res2.data.items?.map(i => i.product._id) || []);
    } catch (err) {
      console.log(err);
    }
  };

  const onCartAdd = async id => {
    try {
      await axios.patch(`/cart/add/${id}`);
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
        alert("it's your Product");
      }
    } catch (e) {
      console.log(e.message);
    }
  };

  useEffect(() => {
    fetchProducts();
  }, [main, sub, page, squery, query]);

  if (loading)
    return (
      <div className="cat-loader">
        <GridLoader size={25} />
      </div>
    );

  return (
    <div className="category-page">
      <ProductNav searching={setSquery} />

      <div className="category-layout">
        <div className="filter-section">
          <ProductFilter onFilter={setQuery} catpage={true} />
        </div>

        <div className="right-section">
          <h2 className="cat-title">
            {main} → <span>{sub}</span>
          </h2>

          <div className="products-grid">
            {products.length === 0 ? (
              <p className="no-products">No items found</p>
            ) : (
              products.map(p => (
                <div
                  key={p._id}
                  className="product-card"
                  onClick={() => navigate(`/product/${p._id}`)}
                >
                  <div className="img-wrapper">
                    <img src={p.image} alt={p.title} />
                    <div
                      className="wishlist-icon"
                      onClick={e => {
                        e.stopPropagation();
                        onWishlistToggle(p._id, p.canBuy);
                      }}
                    >
                      <i
                        className={
                          wishlist.includes(p._id)
                            ? 'fa-solid fa-heart filled'
                            : 'fa-regular fa-heart'
                        }
                      ></i>
                    </div>
                  </div>

                  <div className="product-info">
                    <h3 className="product-title">{p.title}</h3>
                    <p className="product-price">₹{p.price}</p>
                  </div>

                  <p className="product-stock">
                    {p.stock ? 'In Stock' : 'Currently Unavailable'}
                  </p>

                  <div className="product-actions">
                    {p.canBuy ? (
                      <>
                        <button
                          className="btn-cart"
                          onClick={e => {
                            e.stopPropagation();
                            onCartAdd(p._id);
                          }}
                        >
                          <Handbag size={16} /> Add to Bag
                        </button>
                        <button
                          className="btn-buy"
                          style={{ display: p.stock > 0 ? 'block' : 'none' }}
                          onClick={e => {
                            e.stopPropagation();
                            onBuy(p._id, p.stock);
                          }}
                        >
                          <IndianRupee size={16} /> Buy Now
                        </button>
                      </>
                    ) : (
                      <button
                        className="btn-edit"
                        onClick={e => {
                          e.stopPropagation();
                          navigate(`/editproduct/${p._id}`);
                        }}
                      >
                        <Pen size={16} /> Edit
                      </button>
                    )}
                  </div>
                </div>
              ))
            )}
          </div>
          <Pagination page={page} setPage={setPage} />
        </div>
      </div>
    </div>
  );
};

export default ProductCat;
