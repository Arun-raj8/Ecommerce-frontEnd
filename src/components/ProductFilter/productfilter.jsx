import { useState } from 'react';
import { Range } from 'react-range';
import categories from '../../utils/catagories';
import './productfilter.css';

const ProductFilter = ({ onFilter, catpage = false }) => {
  const [selectedCategory, setSelectedCategory] = useState('');
  const [selectedSubcats, setSelectedSubcats] = useState([]);
  const [sortOption, setSortOption] = useState('');
  const [price, setPrice] = useState([0, 100000]);

  const buildQuery = (
    sort = sortOption,
    cat = selectedCategory,
    subs = selectedSubcats,
    priceRange = price
  ) => {
    let query = '';

    if (sort) query += `sortby=price&sortorder=${sort}`;
    if (cat) query += `${query ? '&' : ''}mainCategory=${cat}`;
    if (subs.length > 0)
      query += `${query ? '&' : ''}subCategory=${subs.join(',')}`;
    if (priceRange[0] > 0)
      query += `${query ? '&' : ''}minprice=${priceRange[0]}`;
    if (priceRange[1] < 100000)
      query += `${query ? '&' : ''}maxprice=${priceRange[1]}`;

    onFilter(query);
  };

  const handleSort = value => {
    setSortOption(value);
    buildQuery(value);
  };

  const handleCategory = cat => {
    setSelectedCategory(cat);
    setSelectedSubcats([]);
    buildQuery(sortOption, cat, []);
  };

  const handleSubcat = sub => {
    const updated = selectedSubcats.includes(sub)
      ? selectedSubcats.filter(s => s !== sub)
      : [...selectedSubcats, sub];

    setSelectedSubcats(updated);
    buildQuery(sortOption, selectedCategory, updated);
  };

  const handlePrice = val => {
    setPrice(val);
    buildQuery(sortOption, selectedCategory, selectedSubcats, val);
  };

  const clearFilters = () => {
    setSelectedCategory('');
    setSelectedSubcats([]);
    setSortOption('');
    setPrice([0, 100000]);
    onFilter('');
  };

  return (
    <div className="filter-sidebar">
      <div className="filter-block">
        <div className="filter-title">Sort By</div>

        <label className="filter-option">
          <input
            type="radio"
            name="sort"
            checked={sortOption === 'asc'}
            onChange={() => handleSort('asc')}
          />
          Price: Low to High
        </label>

        <label className="filter-option">
          <input
            type="radio"
            name="sort"
            checked={sortOption === 'desc'}
            onChange={() => handleSort('desc')}
          />
          Price: High to Low
        </label>
      </div>

      <div
        className="filter-block"
        style={{ display: catpage ? 'none' : 'block' }}
      >
        <div className="filter-title">Category</div>

        {Object.keys(categories).map(cat => (
          <label key={cat} className="filter-option">
            <input
              type="radio"
              name="category"
              checked={selectedCategory === cat}
              onChange={() => handleCategory(cat)}
            />
            {cat}
          </label>
        ))}
      </div>

      {selectedCategory && (
        <div className="filter-block">
          <div className="filter-title">Sub-Category</div>

          {categories[selectedCategory].map(sub => (
            <label key={sub} className="filter-option">
              <input
                type="checkbox"
                checked={selectedSubcats.includes(sub)}
                onChange={() => handleSubcat(sub)}
              />
              {sub}
            </label>
          ))}
        </div>
      )}

      <div className="filter-block">
        <div className="filter-title">Price</div>
        <Range
          values={price}
          step={500}
          min={0}
          max={100000}
          onChange={handlePrice}
          renderTrack={({ props, children }) => (
            <div {...props} style={{ ...props.style }} className="slider-track">
              {children}
            </div>
          )}
          renderThumb={({ props }) => (
            <div {...props} className="slider-thumb" />
          )}
        />

        <div className="price-row">
          <span>₹{price[0]}</span>
          <span>₹{price[1]}</span>
        </div>
      </div>

      <button className="clear-btn" onClick={clearFilters}>
        Clear All
      </button>
    </div>
  );
};

export default ProductFilter;
