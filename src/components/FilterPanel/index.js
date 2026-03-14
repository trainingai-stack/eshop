import React, { useState, useEffect, useCallback } from 'react';
import { useSearchParams } from 'react-router';
import { categories, brands, priceRanges, sortOptions } from '../../mock/goodsData';
import './index.css';

const FilterPanel = ({ onFilterChange, filteredCount, totalCount }) => {
  const [searchParams, setSearchParams] = useSearchParams();
  const [isExpanded, setIsExpanded] = useState(true);
  
  // 筛选状态
  const [filters, setFilters] = useState({
    sort: 'comprehensive',
    categories: [],
    brands: [],
    priceRanges: [],
    minPrice: '',
    maxPrice: ''
  });

  // 从URL读取筛选条件
  useEffect(() => {
    const sort = searchParams.get('sort') || 'comprehensive';
    const categoryParam = searchParams.get('categories');
    const brandParam = searchParams.get('brands');
    const priceRangeParam = searchParams.get('priceRanges');
    const minPrice = searchParams.get('minPrice') || '';
    const maxPrice = searchParams.get('maxPrice') || '';

    setFilters({
      sort,
      categories: categoryParam ? categoryParam.split(',') : [],
      brands: brandParam ? brandParam.split(',') : [],
      priceRanges: priceRangeParam ? priceRangeParam.split(',') : [],
      minPrice,
      maxPrice
    });
  }, [searchParams]);

  // 更新URL参数
  const updateSearchParams = useCallback((newFilters) => {
    const params = new URLSearchParams();
    
    // 保留原有的搜索关键词
    const keyword = searchParams.get('key');
    if (keyword) params.set('key', keyword);
    
    if (newFilters.sort && newFilters.sort !== 'comprehensive') {
      params.set('sort', newFilters.sort);
    }
    if (newFilters.categories.length > 0) {
      params.set('categories', newFilters.categories.join(','));
    }
    if (newFilters.brands.length > 0) {
      params.set('brands', newFilters.brands.join(','));
    }
    if (newFilters.priceRanges.length > 0) {
      params.set('priceRanges', newFilters.priceRanges.join(','));
    }
    if (newFilters.minPrice) {
      params.set('minPrice', newFilters.minPrice);
    }
    if (newFilters.maxPrice) {
      params.set('maxPrice', newFilters.maxPrice);
    }
    
    setSearchParams(params);
  }, [searchParams, setSearchParams]);

  // 处理排序变化
  const handleSortChange = (sortId) => {
    const newFilters = { ...filters, sort: sortId };
    setFilters(newFilters);
    updateSearchParams(newFilters);
    onFilterChange(newFilters);
  };

  // 处理分类选择
  const handleCategoryToggle = (categoryId) => {
    const newCategories = filters.categories.includes(categoryId)
      ? filters.categories.filter(id => id !== categoryId)
      : [...filters.categories, categoryId];
    
    const newFilters = { ...filters, categories: newCategories };
    setFilters(newFilters);
    updateSearchParams(newFilters);
    onFilterChange(newFilters);
  };

  // 处理品牌选择
  const handleBrandToggle = (brandId) => {
    const newBrands = filters.brands.includes(brandId)
      ? filters.brands.filter(id => id !== brandId)
      : [...filters.brands, brandId];
    
    const newFilters = { ...filters, brands: newBrands };
    setFilters(newFilters);
    updateSearchParams(newFilters);
    onFilterChange(newFilters);
  };

  // 处理价格区间选择
  const handlePriceRangeToggle = (rangeId) => {
    const newPriceRanges = filters.priceRanges.includes(rangeId)
      ? filters.priceRanges.filter(id => id !== rangeId)
      : [...filters.priceRanges, rangeId];
    
    const newFilters = { ...filters, priceRanges: newPriceRanges };
    setFilters(newFilters);
    updateSearchParams(newFilters);
    onFilterChange(newFilters);
  };

  // 处理自定义价格
  const handleCustomPriceChange = (type, value) => {
    const newFilters = { ...filters, [type]: value };
    setFilters(newFilters);
  };

  const handleCustomPriceConfirm = () => {
    updateSearchParams(filters);
    onFilterChange(filters);
  };

  // 删除单个筛选标签
  const removeFilterTag = (type, value) => {
    let newFilters = { ...filters };
    
    switch (type) {
      case 'category':
        newFilters.categories = newFilters.categories.filter(id => id !== value);
        break;
      case 'brand':
        newFilters.brands = newFilters.brands.filter(id => id !== value);
        break;
      case 'priceRange':
        newFilters.priceRanges = newFilters.priceRanges.filter(id => id !== value);
        break;
      case 'customPrice':
        newFilters.minPrice = '';
        newFilters.maxPrice = '';
        break;
      default:
        break;
    }
    
    setFilters(newFilters);
    updateSearchParams(newFilters);
    onFilterChange(newFilters);
  };

  // 重置所有筛选
  const resetFilters = () => {
    const defaultFilters = {
      sort: 'comprehensive',
      categories: [],
      brands: [],
      priceRanges: [],
      minPrice: '',
      maxPrice: ''
    };
    setFilters(defaultFilters);
    updateSearchParams(defaultFilters);
    onFilterChange(defaultFilters);
  };

  // 获取当前激活的筛选标签
  const getActiveFilterTags = () => {
    const tags = [];
    
    filters.categories.forEach(id => {
      const category = categories.find(c => c.id === id);
      if (category) {
        tags.push({ type: 'category', id, name: category.name });
      }
    });
    
    filters.brands.forEach(id => {
      const brand = brands.find(b => b.id === id);
      if (brand) {
        tags.push({ type: 'brand', id, name: brand.name });
      }
    });
    
    filters.priceRanges.forEach(id => {
      const range = priceRanges.find(r => r.id === id);
      if (range) {
        tags.push({ type: 'priceRange', id, name: range.name });
      }
    });
    
    if (filters.minPrice || filters.maxPrice) {
      const min = filters.minPrice || '0';
      const max = filters.maxPrice || '∞';
      tags.push({ type: 'customPrice', id: 'custom', name: `${min}-${max}元` });
    }
    
    return tags;
  };

  const activeTags = getActiveFilterTags();
  const hasActiveFilters = activeTags.length > 0 || filters.sort !== 'comprehensive';

  return (
    <div className="filter-panel">
      {/* 排序栏 */}
      <div className="sort-bar">
        <div className="sort-options">
          {sortOptions.map(option => (
            <button
              key={option.id}
              className={`sort-btn ${filters.sort === option.id ? 'active' : ''}`}
              onClick={() => handleSortChange(option.id)}
            >
              {option.name}
            </button>
          ))}
        </div>
        <div className="result-count">
          共 <span className="count">{filteredCount}</span> 件商品
          {filteredCount !== totalCount && (
            <span className="total"> (总计 {totalCount} 件)</span>
          )}
        </div>
      </div>

      {/* 筛选标签 */}
      {activeTags.length > 0 && (
        <div className="filter-tags-bar">
          <span className="tags-label">已选筛选：</span>
          <div className="filter-tags">
            {activeTags.map(tag => (
              <span key={`${tag.type}-${tag.id}`} className="filter-tag">
                {tag.name}
                <button 
                  className="tag-remove"
                  onClick={() => removeFilterTag(tag.type, tag.id)}
                >
                  ×
                </button>
              </span>
            ))}
          </div>
          <button className="reset-btn" onClick={resetFilters}>
            重置筛选
          </button>
        </div>
      )}

      {/* 筛选面板展开/收起按钮 */}
      <div className="filter-toggle-bar">
        <button 
          className="filter-toggle-btn"
          onClick={() => setIsExpanded(!isExpanded)}
        >
          {isExpanded ? '收起筛选' : '展开筛选'}
          <span className={`toggle-icon ${isExpanded ? 'expanded' : ''}`}>▼</span>
        </button>
      </div>

      {/* 筛选条件面板 */}
      {isExpanded && (
        <div className="filter-conditions">
          {/* 分类筛选 */}
          <div className="filter-section">
            <div className="filter-label">分类：</div>
            <div className="filter-options">
              {categories.map(category => (
                <label 
                  key={category.id} 
                  className={`filter-option ${filters.categories.includes(category.id) ? 'active' : ''}`}
                >
                  <input
                    type="checkbox"
                    checked={filters.categories.includes(category.id)}
                    onChange={() => handleCategoryToggle(category.id)}
                  />
                  <span>{category.name}</span>
                </label>
              ))}
            </div>
          </div>

          {/* 品牌筛选 */}
          <div className="filter-section">
            <div className="filter-label">品牌：</div>
            <div className="filter-options">
              {brands.map(brand => (
                <label 
                  key={brand.id} 
                  className={`filter-option ${filters.brands.includes(brand.id) ? 'active' : ''}`}
                >
                  <input
                    type="checkbox"
                    checked={filters.brands.includes(brand.id)}
                    onChange={() => handleBrandToggle(brand.id)}
                  />
                  <span>{brand.name}</span>
                </label>
              ))}
            </div>
          </div>

          {/* 价格区间筛选 */}
          <div className="filter-section">
            <div className="filter-label">价格：</div>
            <div className="filter-options">
              {priceRanges.map(range => (
                <label 
                  key={range.id} 
                  className={`filter-option ${filters.priceRanges.includes(range.id) ? 'active' : ''}`}
                >
                  <input
                    type="checkbox"
                    checked={filters.priceRanges.includes(range.id)}
                    onChange={() => handlePriceRangeToggle(range.id)}
                  />
                  <span>{range.name}</span>
                </label>
              ))}
              <div className="custom-price">
                <input
                  type="number"
                  placeholder="最低价"
                  value={filters.minPrice}
                  onChange={(e) => handleCustomPriceChange('minPrice', e.target.value)}
                />
                <span className="price-separator">-</span>
                <input
                  type="number"
                  placeholder="最高价"
                  value={filters.maxPrice}
                  onChange={(e) => handleCustomPriceChange('maxPrice', e.target.value)}
                />
                <button onClick={handleCustomPriceConfirm}>确定</button>
              </div>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};

export default FilterPanel;
