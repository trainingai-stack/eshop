import React, { useEffect, useState, useCallback, useMemo } from 'react';
import { useNavigate, useLocation } from 'react-router';
import Head from '../../components/Head';
import GoodsCard from '../../components/GoodsCard';
import CartSuspend from '../../components/CartSuspend';
import FilterPanel from '../../components/FilterPanel';
import SortBar from '../../components/SortBar';
import FilterTags from '../../components/FilterTags';
import './index.css';

const MOCK_GOODS = [
  { id: 1, name: 'Apple MacBook Pro 14英寸 M3芯片笔记本电脑', price: 14999, sales: 2580, category: '电脑', subCategory: '笔记本电脑', brand: 'apple', rating: 4.9, createdAt: '2024-01-15', discount: 0.95 },
  { id: 2, name: '华为 Mate 60 Pro 5G智能手机', price: 6999, sales: 15200, category: '手机', subCategory: '华为手机', brand: 'huawei', rating: 4.8, createdAt: '2024-02-01', discount: 1 },
  { id: 3, name: '小米14 Ultra 徕卡光学镜头旗舰手机', price: 5999, sales: 8900, category: '手机', subCategory: '小米手机', brand: 'xiaomi', rating: 4.7, createdAt: '2024-01-20', discount: 0.9 },
  { id: 4, name: 'Sony A7M4 全画幅微单相机', price: 16999, sales: 1200, category: '相机', subCategory: '微单相机', brand: 'sony', rating: 4.9, createdAt: '2023-12-01', discount: 0.85 },
  { id: 5, name: 'Apple AirPods Pro 2 主动降噪蓝牙耳机', price: 1899, sales: 35000, category: '耳机', subCategory: '蓝牙耳机', brand: 'apple', rating: 4.8, createdAt: '2024-01-10', discount: 1 },
  { id: 6, name: '华硕 ROG 游戏路由器 WiFi6', price: 1299, sales: 4500, category: '路由器', subCategory: '游戏路由器', brand: 'asus', rating: 4.6, createdAt: '2023-11-15', discount: 0.88 },
  { id: 7, name: 'Anker 65W 氮化镓快充充电器', price: 199, sales: 89000, category: '电源', subCategory: '快充电源', brand: 'anker', rating: 4.7, createdAt: '2024-02-10', discount: 0.8 },
  { id: 8, name: '罗技 G502 无线游戏鼠标', price: 499, sales: 12000, category: '鼠标', subCategory: '游戏鼠标', brand: 'logitech', rating: 4.8, createdAt: '2023-10-20', discount: 0.75 },
  { id: 9, name: 'HHKB Professional 静电容键盘', price: 2499, sales: 3200, category: '键盘', subCategory: '机械键盘', brand: 'hhkb', rating: 4.9, createdAt: '2023-09-01', discount: 1 },
  { id: 10, name: '戴尔 U2723QE 4K显示器 IPS', price: 3999, sales: 2100, category: '显示器', subCategory: '4K显示器', brand: 'dell', rating: 4.7, createdAt: '2024-01-05', discount: 0.92 },
  { id: 11, name: 'Samsung Galaxy S24 Ultra 智能手机', price: 9999, sales: 6800, category: '手机', subCategory: '三星手机', brand: 'samsung', rating: 4.8, createdAt: '2024-02-15', discount: 0.95 },
  { id: 12, name: 'OPPO Find X7 Ultra 影像旗舰', price: 5999, sales: 4500, category: '手机', subCategory: 'OPPO手机', brand: 'oppo', rating: 4.6, createdAt: '2024-01-25', discount: 0.9 },
  { id: 13, name: 'vivo X100 Pro 天玑9300旗舰', price: 4999, sales: 5200, category: '手机', subCategory: 'vivo手机', brand: 'vivo', rating: 4.7, createdAt: '2024-01-18', discount: 0.88 },
  { id: 14, name: '联想 ThinkPad X1 Carbon 商务本', price: 11999, sales: 1800, category: '电脑', subCategory: '笔记本电脑', brand: 'lenovo', rating: 4.8, createdAt: '2023-12-10', discount: 0.9 },
  { id: 15, name: 'HP 惠普暗影精灵9 游戏本', price: 8499, sales: 3200, category: '电脑', subCategory: '游戏本', brand: 'hp', rating: 4.6, createdAt: '2024-01-08', discount: 0.85 },
  { id: 16, name: 'LG 27GP950 4K电竞显示器', price: 4999, sales: 1500, category: '显示器', subCategory: '电竞显示器', brand: 'lg', rating: 4.7, createdAt: '2023-11-20', discount: 0.82 },
];

const SORT_FUNCTIONS = {
  default: (a, b) => b.sales - a.sales,
  sales: (a, b) => b.sales - a.sales,
  newest: (a, b) => new Date(b.createdAt) - new Date(a.createdAt),
  price_asc: (a, b) => a.price - b.price,
  price_desc: (a, b) => b.price - a.price,
  rating: (a, b) => b.rating - a.rating,
  discount: (a, b) => a.discount - b.discount,
};

export default function Search() {
  const location = useLocation();
  const navigate = useNavigate();
  
  const [filters, setFilters] = useState({});
  const [sortBy, setSortBy] = useState('default');
  const [searchKey, setSearchKey] = useState('');
  const [isFilterExpanded, setIsFilterExpanded] = useState(true);

  useEffect(() => {
    const params = new URLSearchParams(location.search);
    const urlFilters = {};
    
    const key = params.get('key');
    if (key) {
      setSearchKey(key);
    }
    
    const category = params.get('category');
    if (category) {
      urlFilters.category = category;
    }
    
    const subCategory = params.get('subCategory');
    if (subCategory) {
      urlFilters.subCategory = subCategory;
    }
    
    const brand = params.get('brand');
    if (brand) {
      urlFilters.brand = brand;
    }
    
    const priceRange = params.get('priceRange');
    if (priceRange) {
      urlFilters.priceRange = priceRange;
    }
    
    const minPrice = params.get('minPrice');
    if (minPrice) {
      urlFilters.minPrice = parseInt(minPrice, 10);
    }
    
    const maxPrice = params.get('maxPrice');
    if (maxPrice) {
      urlFilters.maxPrice = parseInt(maxPrice, 10);
    }
    
    const sort = params.get('sort');
    if (sort) {
      setSortBy(sort);
    }
    
    setFilters(urlFilters);
  }, [location.search]);

  const updateUrl = useCallback((newFilters, newSortBy, newSearchKey) => {
    const params = new URLSearchParams();
    
    if (newSearchKey) {
      params.set('key', newSearchKey);
    }
    
    if (newFilters.category) {
      params.set('category', newFilters.category);
    }
    if (newFilters.subCategory) {
      params.set('subCategory', newFilters.subCategory);
    }
    if (newFilters.brand) {
      params.set('brand', newFilters.brand);
    }
    if (newFilters.priceRange) {
      params.set('priceRange', newFilters.priceRange);
    }
    if (newFilters.minPrice !== undefined) {
      params.set('minPrice', newFilters.minPrice.toString());
    }
    if (newFilters.maxPrice !== undefined) {
      params.set('maxPrice', newFilters.maxPrice.toString());
    }
    if (newSortBy && newSortBy !== 'default') {
      params.set('sort', newSortBy);
    }
    
    const searchString = params.toString();
    navigate({
      pathname: '/search',
      search: searchString ? `?${searchString}` : ''
    }, { replace: true });
  }, [navigate]);

  const handleFilterChange = useCallback((newFilters) => {
    setFilters(newFilters);
    updateUrl(newFilters, sortBy, searchKey);
  }, [sortBy, searchKey, updateUrl]);

  const handleSortChange = useCallback((newSortBy) => {
    setSortBy(newSortBy);
    updateUrl(filters, newSortBy, searchKey);
  }, [filters, searchKey, updateUrl]);

  const handleRemoveFilter = useCallback((filterKey) => {
    const newFilters = { ...filters };
    
    if (filterKey === 'searchKey') {
      setSearchKey('');
    } else if (filterKey === 'category') {
      delete newFilters.category;
      delete newFilters.subCategory;
    } else if (filterKey === 'price') {
      delete newFilters.priceRange;
      delete newFilters.minPrice;
      delete newFilters.maxPrice;
    } else {
      delete newFilters[filterKey];
    }
    
    setFilters(newFilters);
    updateUrl(newFilters, sortBy, filterKey === 'searchKey' ? '' : searchKey);
  }, [filters, sortBy, searchKey, updateUrl]);

  const handleClearAll = useCallback(() => {
    setFilters({});
    setSearchKey('');
    setSortBy('default');
    updateUrl({}, 'default', '');
  }, [updateUrl]);

  const filteredGoods = useMemo(() => {
    let result = [...MOCK_GOODS];
    
    if (searchKey) {
      const lowerKey = searchKey.toLowerCase();
      result = result.filter(item => 
        item.name.toLowerCase().includes(lowerKey) ||
        item.category.toLowerCase().includes(lowerKey) ||
        item.subCategory.toLowerCase().includes(lowerKey)
      );
    }
    
    if (filters.category) {
      result = result.filter(item => {
        if (filters.subCategory) {
          return item.subCategory === filters.subCategory;
        }
        return item.category === filters.category;
      });
    }
    
    if (filters.brand) {
      result = result.filter(item => item.brand === filters.brand);
    }
    
    if (filters.minPrice !== undefined || filters.maxPrice !== undefined) {
      result = result.filter(item => {
        const price = item.price * item.discount;
        if (filters.minPrice !== undefined && price < filters.minPrice) {
          return false;
        }
        if (filters.maxPrice !== undefined && price > filters.maxPrice) {
          return false;
        }
        return true;
      });
    }
    
    if (SORT_FUNCTIONS[sortBy]) {
      result.sort(SORT_FUNCTIONS[sortBy]);
    }
    
    return result;
  }, [filters, sortBy, searchKey]);

  const hasActiveFilters = searchKey || Object.keys(filters).length > 0;

  return (
    <div className="search-page">
      <CartSuspend />
      
      <div className="search-container">
        <FilterPanel
          filters={filters}
          onFilterChange={handleFilterChange}
          isExpanded={isFilterExpanded}
          onToggleExpand={() => setIsFilterExpanded(!isFilterExpanded)}
        />
        
        <div className="search-main">
          {hasActiveFilters && (
            <FilterTags
              filters={filters}
              searchKey={searchKey}
              onRemoveFilter={handleRemoveFilter}
              onClearAll={handleClearAll}
            />
          )}
          
          <SortBar
            sortBy={sortBy}
            onSortChange={handleSortChange}
            resultCount={filteredGoods.length}
          />
          
          <div className="search-result-info">
            {searchKey && (
              <span className="search-keyword">
                搜索 "<strong>{searchKey}</strong>" 
              </span>
            )}
            <span className="result-count">
              找到 {filteredGoods.length} 件商品
            </span>
          </div>
          
          {filteredGoods.length > 0 ? (
            <div className="search-list">
              {filteredGoods.map(goods => (
                <GoodsCard key={goods.id} type={1} />
              ))}
            </div>
          ) : (
            <div className="search-empty">
              <div className="empty-icon">🔍</div>
              <div className="empty-text">没有找到符合条件的商品</div>
              <div className="empty-hint">请尝试调整筛选条件或搜索其他关键词</div>
              <button className="empty-btn" onClick={handleClearAll}>
                清除筛选条件
              </button>
            </div>
          )}
        </div>
      </div>
    </div>
  );
}
