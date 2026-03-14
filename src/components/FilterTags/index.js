import React from 'react';
import './index.css';

const BRAND_MAP = {
  apple: 'Apple',
  samsung: 'Samsung',
  huawei: '华为',
  xiaomi: '小米',
  oppo: 'OPPO',
  vivo: 'vivo',
  sony: 'Sony',
  lenovo: '联想',
  asus: '华硕',
  dell: '戴尔',
  hp: '惠普',
  lg: 'LG',
};

const PRICE_RANGE_LABELS = {
  '0-100': '0 - 100',
  '100-500': '100 - 500',
  '500-1000': '500 - 1,000',
  '1000-3000': '1,000 - 3,000',
  '3000-5000': '3,000 - 5,000',
  '5000-10000': '5,000 - 10,000',
  '10000+': '10,000 以上',
};

export default function FilterTags(props) {
  const { 
    filters = {}, 
    searchKey = '',
    onRemoveFilter,
    onClearAll 
  } = props;

  const tags = [];

  if (searchKey) {
    tags.push({
      type: 'searchKey',
      label: `关键词: ${searchKey}`,
      key: 'searchKey'
    });
  }

  if (filters.category) {
    tags.push({
      type: 'category',
      label: `分类: ${filters.subCategory || filters.category}`,
      key: 'category'
    });
  }

  if (filters.brand) {
    tags.push({
      type: 'brand',
      label: `品牌: ${BRAND_MAP[filters.brand] || filters.brand}`,
      key: 'brand'
    });
  }

  if (filters.priceRange) {
    tags.push({
      type: 'priceRange',
      label: `价格: ${PRICE_RANGE_LABELS[filters.priceRange] || filters.priceRange}`,
      key: 'priceRange'
    });
  } else if (filters.minPrice !== undefined || filters.maxPrice !== undefined) {
    let priceLabel = '价格: ';
    if (filters.minPrice !== undefined && filters.maxPrice !== undefined) {
      priceLabel += `${filters.minPrice.toLocaleString()} - ${filters.maxPrice.toLocaleString()}`;
    } else if (filters.minPrice !== undefined) {
      priceLabel += `${filters.minPrice.toLocaleString()} 以上`;
    } else {
      priceLabel += `${filters.maxPrice.toLocaleString()} 以下`;
    }
    tags.push({
      type: 'price',
      label: priceLabel,
      key: 'price'
    });
  }

  if (tags.length === 0) {
    return null;
  }

  return (
    <div className="filter-tags">
      <div className="filter-tags-list">
        <span className="filter-tags-label">已选条件:</span>
        {tags.map(tag => (
          <div key={tag.key} className="filter-tag">
            <span className="filter-tag-text">{tag.label}</span>
            <span 
              className="filter-tag-close"
              onClick={() => onRemoveFilter(tag.key)}
            >
              ×
            </span>
          </div>
        ))}
      </div>
      <div className="filter-tags-clear" onClick={onClearAll}>
        清除全部
      </div>
    </div>
  );
}
