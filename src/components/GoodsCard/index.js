import React, { useEffect } from 'react';
import './index.css';
import useNavigate from '../../CRoute/useNavigate.js';
import useAppear from '../../Hooks/useAppear.js';

export default function GoodsCard(props) {
  const { 
    type = 1,
    id,
    name = '商品名称',
    price = 0,
    sales = 0,
    image,
    isNew = false,
    rating = 5,
    category = '',
    brand = ''
  } = props;
  
  const navigator = useNavigate();
  const [ref, isAppear] = useAppear({
    threshold: 0,
    rootMargin: '40px',
    once: true
  });
  
  const handleToDetailPage = () => {
    navigator('/detail');
  };

  // 格式化价格
  const formatPrice = (price) => {
    return price.toLocaleString('zh-CN');
  };

  // 格式化销量
  const formatSales = (sales) => {
    if (sales >= 10000) {
      return `${(sales / 10000).toFixed(1)}万`;
    }
    return sales.toLocaleString('zh-CN');
  };

  const renderGoodsCard = () => {
    if (type === 1) {
      return (
        <div className="goods-card" onClick={handleToDetailPage}>
          <div className="cover">
            <img src={image || '/images/default-goods.png'} alt={name} />
            {isNew && <span className="new-tag">新品</span>}
          </div>
          <div className='info'>
            <div className="name">{name}</div>
            <div className="sales">
              {formatSales(sales)} 已售
              {rating > 0 && <span className="rating">★ {rating}</span>}
            </div>
            <div className="price">
              <span className='unit'>¥</span>
              <span className='value'>{formatPrice(price)}</span>
            </div>
          </div>
        </div>
      );
    } else if (type === 2) {
      return (
        <div className="goods-card-type2" onClick={handleToDetailPage}>
          <div className="cover">
            <img src={image || '/images/default-goods.png'} alt={name} />
            {isNew && <span className="new-tag small">新品</span>}
          </div>
          <div className='info'>
            <div className="name">{name}</div>
            <span className='unit'>¥</span>
            <span className='value'>{formatPrice(price)}</span>
          </div>
        </div>
      );
    } else {
      return (
        <div className="carrot-container">
          <div className="image-wrapper">
            <img
              src={image || '/images/carrots.jpg'}
              alt={name}
            />
          </div>
          <p className="carrot-text">
            {name}
          </p>
        </div>
      );
    }
  };

  return (
    <div ref={ref}>
      {isAppear && renderGoodsCard()}
    </div>
  );
}
