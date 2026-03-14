import React, { useState, useRef, useEffect } from 'react';
import './index.css';
import img_title from '../../assets/cate_select_title.png';
import img_right_arrow from '../../assets/right_arrow.png';
import img_right_arrow_active from '../../assets/right_arrow_active.png';
import categoryData from './data.json';

export default function CateSelect(props) {
  const { onchange = () => { } } = props;
  const [isOpen, setIsOpen] = useState(false);
  const [index, setIndex] = useState(0);
  const [data, setData] = useState(categoryData);
  const pannelRef = useRef(null);

  const handleClick = (name) => {
    onchange(name);
  };

  const scrollToCategory = (index) => {
    if (pannelRef.current) {
      const titleElement = pannelRef.current.querySelectorAll('.cate-select-pannel-title')[index];
      if (titleElement) {
        const pannel = pannelRef.current;
        pannel.scrollTop = titleElement.offsetTop;
      }
    }
  };

  useEffect(() => {
    if (isOpen) {
      scrollToCategory(index);
    }
  }, [isOpen, index]);

  return (
    <div className={`cate-select ${isOpen ? 'opened' : ''}`}   >
      <img className='cate-select-title' src={img_title} alt="" srcSet="" />
      <div className="cate-select-first-level">
        {
          data.length > 0 ? (
            data.map((item, i) => {
              return (
                <div
                  key={i}
                  onClick={() => { setIsOpen(true); setIndex(i); }}
                  className={`cate-select-item ${i === index ? 'active' : ''}`}>
                  <div>{item.name}</div>
                  <img className='cate-select-item-arrow' src={img_right_arrow_active} alt="" srcSet="" />
                </div>
              );
            })
          ) : (
            <div></div>
          )
        }
      </div>

      {
        isOpen && (
          <div className="cate-select-pannel" ref={pannelRef}>
            {
              data.length > 0 && data.map((item, i) => {
                return (
                  <>
                    <div className='cate-select-pannel-title'>{item.name}</div>
                    <div className='cate-select-pannel-content'>
                      {
                        item.children.map((child, j) => {
                          return (
                            <div key={j} className='cate-select-pannel-item' onClick={() => { handleClick(child.name); }}>{child.name}</div>
                          );
                        })
                      }
                    </div>
                  </>
                );
              })
            }
          </div>
        )
      }
    </div>
  );
}