import { useEffect, useState } from 'react';
import { useNavigate, useParams } from 'react-router-dom';
import axios from '../../utils/axios';
import categories from '../../utils/catagories';
import './addProduct.css';

const AddProduct = () => {
  const navigate = useNavigate();
  const { id } = useParams();

  const [addProduct, setAddProduct] = useState({
    title: '',
    description: '',
    price: '',
    mainCategory: '',
    subCategory: '',
    stock: '',
    image: null,
  });

  const handleChange = e => {
    const { name, value } = e.target;
    setAddProduct(prev => ({ ...prev, [name]: value }));
  };

  const handleCategoryChange = e => {
    const selectedMain = e.target.value;
    setAddProduct(prev => ({
      ...prev,
      mainCategory: selectedMain,
      subCategory: '',
    }));
  };

  const handleSubCategoryChange = e => {
    setAddProduct(prev => ({ ...prev, subCategory: e.target.value }));
  };

  const fetchDataId = async () => {
    try {
      const response = await axios.get(`/product/${id}`);
      setAddProduct(response.data);
    } catch (e) {
      console.error(e.message);
    }
  };

  const onFile = async e => {
    try {
      const formData = new FormData();
      formData.append('img', e.target.files[0]);
      const response = await axios.post('/upload-image', formData);
      setAddProduct({ ...addProduct, image: response.data.url });
    } catch (e) {
      console.log(e.message);
    }
  };

  const onSubmit = async () => {
    try {
      if (!id) {
        await axios.post('/product', addProduct);
      } else {
        await axios.patch(`/product/${id}`, addProduct);
      }
      navigate('/profile');
    } catch (e) {
      console.log('Error response:', e.message);
    }
  };

  useEffect(() => {
    if (id) fetchDataId();
  }, [id]);

  return (
    <div className="add-product-page">
      <div className="add-header">
        <h1>{id ? 'Edit Your Product' : 'Sell Your Product'}</h1>
        <p>
          Provide detailed information about your item to help it reach the
          right buyers.
        </p>
      </div>

      <div className="add-product-layout">
        <div className="form-section">
          <div className="input-group">
            <label>Title</label>
            <input
              type="text"
              name="title"
              value={addProduct.title}
              onChange={handleChange}
              placeholder="Enter product title"
            />
          </div>

          <div className="input-group">
            <label>Description</label>
            <textarea
              name="description"
              value={addProduct.description}
              onChange={handleChange}
              placeholder="Write a short description..."
            />
          </div>

          <div className="input-group-row">
            <div className="input-group half">
              <label>Price (₹)</label>
              <input
                type="number"
                name="price"
                value={addProduct.price}
                onChange={handleChange}
                placeholder="Enter price"
              />
            </div>

            <div className="input-group half">
              <label>Stock</label>
              <input
                type="number"
                name="stock"
                value={addProduct.stock}
                onChange={handleChange}
                placeholder="Enter available stock"
              />
            </div>
          </div>

          <div className="input-group">
            <label>Main Category</label>
            <select
              name="mainCategory"
              value={addProduct.mainCategory}
              onChange={handleCategoryChange}
            >
              <option value="">Select Main Category</option>
              {Object.keys(categories).map(cat => (
                <option key={cat} value={cat}>
                  {cat}
                </option>
              ))}
            </select>
          </div>

          {addProduct.mainCategory && (
            <div className="input-group">
              <label>Sub Category</label>
              <select
                name="subCategory"
                value={addProduct.subCategory}
                onChange={handleSubCategoryChange}
              >
                <option value="">Select Sub Category</option>
                {categories[addProduct.mainCategory].map(sub => (
                  <option key={sub} value={sub}>
                    {sub}
                  </option>
                ))}
              </select>
            </div>
          )}

          <div className="submit-div">
            <button onClick={onSubmit}>
              {id ? 'Update Product' : 'Add Product'}
            </button>
          </div>
        </div>

        <div className="image-section">
          <div className="image-upload">
            <label className="upload-box">
              {addProduct.image ? (
                <img
                  src={addProduct.image}
                  alt="Preview"
                  className="preview-image"
                />
              ) : (
                <p>Click to upload image</p>
              )}
              <input type="file" name="image" onChange={onFile} />
            </label>
          </div>
        </div>
      </div>
    </div>
  );
};

export default AddProduct;
