import React, { useState } from 'react';
import './index.css';
import categoryData from '../CateSelect/data.json';

const BRAND_DATA = [
  { id: 'apple', name: 'Apple' },
  { id: 'samsung', name: 'Samsung' },
  { id: 'huawei', name: '华为' },
  { id: 'xiaomi', name: '小米' },
  { id: 'oppo', name: 'OPPO' },
  { id: 'vivo', name: 'vivo' },
  { id: 'sony', name: 'Sony' },
  { id: 'lenovo', name: '联想' },
  { id: 'asus', name: '华硕' },
  { id: 'dell', name: '戴尔' },
  { id: 'hp', name: '惠普' },
  { id: 'lg', name: 'LG' },
];

const PRICE_RANGES = [
  { id: '0-100', label: '0-100', min: 0, max: 100 },
  { id: '100-500', label: '100-500', min: 100, max: 500 },
  { id: '500-1000', label: '500-1K', min: 500, max: 1000 },
  { id: '1000-3000', label: '1K-3K', min: 1000, max: 3000 },
  { id: '3000-5000', label: '3K-5K', min: 3000, max: 5000 },
  { id: '5000-10000', label: '5K-1W', min: 5000, max: 10000 },
  { id: '10000+', label: '1W+', min: 10000, max: null },
];

export default function FilterPanel(props) {
  const { 
    filters = {}, 
    onFilterChange,
    isExpanded = true,
    onToggleExpand
  } = props;

  const [customPriceMin, setCustomPriceMin] = useState('');
  const [customPriceMax, setCustomPriceMax] = useState('');

  const handleCategoryChange = (category, subCategory = null) => {
    const newFilters = { ...filters };
    if (subCategory) {
      if (newFilters.subCategory === subCategory) {
        delete newFilters.category;
        delete newFilters.subCategory;
      } else {
        newFilters.category = category;
        newFilters.subCategory = subCategory;
      }
    } else {
      if (newFilters.category === category) {
        delete newFilters.category;
        delete newFilters.subCategory;
      } else {
        newFilters.category = category;
        delete newFilters.subCategory;
      }
    }
    onFilterChange(newFilters);
  };

  const handleBrandChange = (brandId) => {
    const newFilters = { ...filters };
    if (newFilters.brand === brandId) {
      delete newFilters.brand;
    } else {
      newFilters.brand = brandId;
    }
    onFilterChange(newFilters);
  };

  const handlePriceRangeChange = (rangeId) => {
    const newFilters = { ...filters };
    if (newFilters.priceRange === rangeId) {
      delete newFilters.priceRange;
      delete newFilters.minPrice;
      delete newFilters.maxPrice;
    } else {
      newFilters.priceRange = rangeId;
      const range = PRICE_RANGES.find(r => r.id === rangeId);
      if (range) {
        newFilters.minPrice = range.min;
        newFilters.maxPrice = range.max;
      }
    }
    setCustomPriceMin('');
    setCustomPriceMax('');
    onFilterChange(newFilters);
  };

  const handleCustomPriceSubmit = () => {
    const newFilters = { ...filters };
    delete newFilters.priceRange;
    
    if (customPriceMin) {
      newFilters.minPrice = parseInt(customPriceMin, 10);
    } else {
      delete newFilters.minPrice;
    }
    
    if (customPriceMax) {
      newFilters.maxPrice = parseInt(customPriceMax, 10);
    } else {
      delete newFilters.maxPrice;
    }
    
    onFilterChange(newFilters);
  };

  const handleCustomPriceChange = (type, value) => {
    const numValue = value.replace(/[^\d]/g, '');
    if (type === 'min') {
      setCustomPriceMin(numValue);
    } else {
      setCustomPriceMax(numValue);
    }
  };

  const getAllSubCategories = () => {
    const allSubs = [];
    categoryData.forEach(cat => {
      cat.children.forEach(child => {
        allSubs.push({ category: cat.name, name: child.name });
      });
    });
    return allSubs.slice(0, 20);
  };

  return (
    <div className={`filter-panel ${isExpanded ? 'expanded' : 'collapsed'}`}>
      <div className="filter-panel-header" onClick={onToggleExpand}>
        <span className="filter-panel-title">筛选条件</span>
        <span className={`filter-panel-toggle ${isExpanded ? 'expanded' : ''}`}>▼</span>
      </div>
      
      {isExpanded && (
        <div className="filter-panel-content">
          <div className="filter-section">
            <div className="filter-section-title">价格</div>
            <div className="filter-section-content">
              <div className="filter-price-ranges">
                {PRICE_RANGES.map(range => (
                  <div
                    key={range.id}
                    className={`filter-option ${filters.priceRange === range.id ? 'active' : ''}`}
                    onClick={() => handlePriceRangeChange(range.id)}
                  >
                    {range.label}
                  </div>
                ))}
              </div>
              <div className="filter-custom-price">
                <input
                  type="text"
                  placeholder="最低"
                  value={customPriceMin}
                  onChange={(e) => handleCustomPriceChange('min', e.target.value)}
                />
                <span>-</span>
                <input
                  type="text"
                  placeholder="最高"
                  value={customPriceMax}
                  onChange={(e) => handleCustomPriceChange('max', e.target.value)}
                />
                <button onClick={handleCustomPriceSubmit}>确定</button>
              </div>
            </div>
          </div>

          <div className="filter-section">
            <div className="filter-section-title">分类</div>
            <div className="filter-section-content">
              <div className="filter-category-list">
                {categoryData.map(cat => (
                  <div
                    key={cat.name}
                    className={`filter-category-main ${filters.category === cat.name && !filters.subCategory ? 'active' : ''}`}
                    onClick={() => handleCategoryChange(cat.name)}
                  >
                    {cat.name}
                  </div>
                ))}
              </div>
            </div>
          </div>

          <div className="filter-section">
            <div className="filter-section-title">品牌</div>
            <div className="filter-section-content">
              <div className="filter-brand-list">
                {BRAND_DATA.map(brand => (
                  <div
                    key={brand.id}
                    className={`filter-option ${filters.brand === brand.id ? 'active' : ''}`}
                    onClick={() => handleBrandChange(brand.id)}
                  >
                    {brand.name}
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
