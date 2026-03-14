import React, { useState, useEffect, useMemo, useCallback } from 'react';
import { useSearchParams } from 'react-router';
import Head from "../../components/Head";
import GoodsCard from "../../components/GoodsCard";
import CartSuspend from "../../components/CartSuspend";
import FilterPanel from "../../components/FilterPanel";
import { goodsData, categories, brands, priceRanges } from "../../mock/goodsData";
import './index.css';

export default function Search() {
  const [searchParams] = useSearchParams();
  const [filteredGoods, setFilteredGoods] = useState([]);
  const [currentFilters, setCurrentFilters] = useState({
    sort: 'comprehensive',
    categories: [],
    brands: [],
    priceRanges: [],
    minPrice: '',
    maxPrice: ''
  });

  // 获取搜索关键词
  const keyword = searchParams.get('key') || '';

  // 筛选和排序商品
  const filterAndSortGoods = useCallback((filters, searchKeyword) => {
    let result = [...goodsData];

    // 关键词搜索
    if (searchKeyword) {
      const lowerKeyword = searchKeyword.toLowerCase();
      result = result.filter(goods => 
        goods.name.toLowerCase().includes(lowerKeyword) ||
        goods.brand.toLowerCase().includes(lowerKeyword) ||
        categories.find(c => c.id === goods.category)?.name.includes(searchKeyword)
      );
    }

    // 分类筛选
    if (filters.categories.length > 0) {
      result = result.filter(goods => filters.categories.includes(goods.category));
    }

    // 品牌筛选
    if (filters.brands.length > 0) {
      result = result.filter(goods => filters.brands.includes(goods.brand));
    }

    // 价格区间筛选
    if (filters.priceRanges.length > 0) {
      result = result.filter(goods => {
        return filters.priceRanges.some(rangeId => {
          const range = priceRanges.find(r => r.id === rangeId);
          if (!range) return false;
          return goods.price >= range.min && goods.price < range.max;
        });
      });
    }

    // 自定义价格筛选
    if (filters.minPrice || filters.maxPrice) {
      const min = filters.minPrice ? parseFloat(filters.minPrice) : 0;
      const max = filters.maxPrice ? parseFloat(filters.maxPrice) : Infinity;
      result = result.filter(goods => goods.price >= min && goods.price <= max);
    }

    // 排序
    switch (filters.sort) {
      case 'price_asc':
        result.sort((a, b) => a.price - b.price);
        break;
      case 'price_desc':
        result.sort((a, b) => b.price - a.price);
        break;
      case 'sales':
        result.sort((a, b) => b.sales - a.sales);
        break;
      case 'newest':
        result.sort((a, b) => new Date(b.createTime) - new Date(a.createTime));
        break;
      case 'rating':
        result.sort((a, b) => b.rating - a.rating);
        break;
      case 'comprehensive':
      default:
        // 综合排序：新品 + 销量 + 评分综合计算
        result.sort((a, b) => {
          const scoreA = (a.isNew ? 100 : 0) + a.sales * 0.001 + a.rating * 10;
          const scoreB = (b.isNew ? 100 : 0) + b.sales * 0.001 + b.rating * 10;
          return scoreB - scoreA;
        });
        break;
    }

    return result;
  }, []);

  // 处理筛选变化
  const handleFilterChange = useCallback((filters) => {
    setCurrentFilters(filters);
    const result = filterAndSortGoods(filters, keyword);
    setFilteredGoods(result);
  }, [filterAndSortGoods, keyword]);

  // 初始化时从URL读取筛选条件并应用
  useEffect(() => {
    const sort = searchParams.get('sort') || 'comprehensive';
    const categoryParam = searchParams.get('categories');
    const brandParam = searchParams.get('brands');
    const priceRangeParam = searchParams.get('priceRanges');
    const minPrice = searchParams.get('minPrice') || '';
    const maxPrice = searchParams.get('maxPrice') || '';

    const initialFilters = {
      sort,
      categories: categoryParam ? categoryParam.split(',') : [],
      brands: brandParam ? brandParam.split(',') : [],
      priceRanges: priceRangeParam ? priceRangeParam.split(',') : [],
      minPrice,
      maxPrice
    };

    setCurrentFilters(initialFilters);
    const result = filterAndSortGoods(initialFilters, keyword);
    setFilteredGoods(result);
  }, [searchParams, keyword, filterAndSortGoods]);

  // 当关键词变化时重新筛选
  useEffect(() => {
    const result = filterAndSortGoods(currentFilters, keyword);
    setFilteredGoods(result);
  }, [keyword, currentFilters, filterAndSortGoods]);

  // 获取分类和品牌名称
  const getCategoryName = (id) => categories.find(c => c.id === id)?.name || id;
  const getBrandName = (id) => brands.find(b => b.id === id)?.name || id;

  return (
    <div className="search-page">
      <CartSuspend />
      <Head />
      
      <div className="search-container">
        {/* 搜索关键词展示 */}
        {keyword && (
          <div className="search-keyword-bar">
            <span className="keyword-label">搜索结果：</span>
            <span className="keyword-value">"{keyword}"</span>
          </div>
        )}

        {/* 筛选面板 */}
        <FilterPanel 
          onFilterChange={handleFilterChange}
          filteredCount={filteredGoods.length}
          totalCount={goodsData.length}
        />

        {/* 商品列表 */}
        <div className="search-list">
          {filteredGoods.length > 0 ? (
            filteredGoods.map(goods => (
              <GoodsCard 
                key={goods.id}
                id={goods.id}
                name={goods.name}
                price={goods.price}
                sales={goods.sales}
                image={goods.image}
                isNew={goods.isNew}
                rating={goods.rating}
                category={getCategoryName(goods.category)}
                brand={getBrandName(goods.brand)}
              />
            ))
          ) : (
            <div className="empty-result">
              <div className="empty-icon">🔍</div>
              <div className="empty-text">没有找到符合条件的商品</div>
              <div className="empty-tips">请尝试调整筛选条件或搜索关键词</div>
            </div>
          )}
        </div>
      </div>
    </div>
  );
}
