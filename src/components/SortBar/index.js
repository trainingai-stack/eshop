import React, { useState } from 'react';
import './index.css';

const SORT_OPTIONS = [
  { id: 'default', label: '综合排序', field: null, order: null },
  { id: 'sales', label: '销量', field: 'sales', order: 'desc' },
  { id: 'newest', label: '新品', field: 'createdAt', order: 'desc' },
  { id: 'price_asc', label: '价格从低到高', field: 'price', order: 'asc' },
  { id: 'price_desc', label: '价格从高到低', field: 'price', order: 'desc' },
  { id: 'rating', label: '好评率', field: 'rating', order: 'desc' },
  { id: 'discount', label: '折扣', field: 'discount', order: 'desc' },
];

export default function SortBar(props) {
  const { 
    sortBy = 'default', 
    onSortChange,
    resultCount = 0 
  } = props;

  const [showDropdown, setShowDropdown] = useState(false);

  const currentSort = SORT_OPTIONS.find(opt => opt.id === sortBy) || SORT_OPTIONS[0];

  const handleSortClick = (sortId) => {
    onSortChange(sortId);
    setShowDropdown(false);
  };

  return (
    <div className="sort-bar">
      <div className="sort-options">
        {SORT_OPTIONS.slice(0, 3).map(option => (
          <div
            key={option.id}
            className={`sort-option ${sortBy === option.id ? 'active' : ''}`}
            onClick={() => handleSortClick(option.id)}
          >
            {option.label}
          </div>
        ))}
        
        <div className="sort-dropdown">
          <div
            className={`sort-option dropdown-trigger ${!['default', 'sales', 'newest'].includes(sortBy) ? 'active' : ''}`}
            onClick={() => setShowDropdown(!showDropdown)}
          >
            <span>
              {['price_asc', 'price_desc', 'rating', 'discount'].includes(sortBy) 
                ? currentSort.label 
                : '更多排序'}
            </span>
            <span className={`dropdown-arrow ${showDropdown ? 'open' : ''}`}>▼</span>
          </div>
          
          {showDropdown && (
            <div className="dropdown-menu">
              {SORT_OPTIONS.slice(3).map(option => (
                <div
                  key={option.id}
                  className={`dropdown-item ${sortBy === option.id ? 'active' : ''}`}
                  onClick={() => handleSortClick(option.id)}
                >
                  {option.label}
                </div>
              ))}
            </div>
          )}
        </div>
      </div>

      <div className="sort-result-count">
        共 <span className="count">{resultCount.toLocaleString()}</span> 件商品
      </div>
    </div>
  );
}
