'use client';

import React, { useRef, useEffect } from 'react';
import Header from '../components/Header';
import Footer from '../components/Footer';
import './globals.css';
import Link from 'next/link';

const HomePage = () => {
  const containerRef = useRef(null);
  const fadeRefs = useRef([]);
  const [messages, setMessages] = React.useState([]);
  const [inputValue, setInputValue] = React.useState('');

  // ===== Категорії =====
  const categories = [
    'Спорядження',
    'Шоломи та комплектуючі',
    'Захисне спорядження',
    'Сітки',
    'Спальні мішки та плащі',
    'Одяг',
    'Розпродаж',
    'Туристичне спорядження',
  ];

  const subCategories = [
    { name: 'Плитоноски', href: '/gear/plate-carriers' }, // <- активне посилання
    {
      name: 'Підсумки',
      subItems: [
        'Підсумки під магазини AK/AR',
        'Підсумки для турнікету',
        'Підсумки для рації',
        'Підсумки для гранат',
        'Аптечні підсумки',
      ],
    },
    { name: 'Сумки скиду' },
    { name: 'Бронежилети' },
    { name: 'Каремати тактичні', href: '/gear/karematy' }, // <- активне посилання
    { name: 'Наколінники/Налокітники', href: '/gear/nakolinniki' }, // <- активне посилання
    { name: 'Військові сумки/Баули' },
    { name: 'Тактичні пояси РПС' },
    { name: 'Сумка-Напашник' , href: '/gear/napashnyk' }, // <- активне посилання
    { name: 'Комплекти' },
    { name: 'Ремені для зброї' },
  ];

  // ===== Drag-прокрутка =====
  let isDown = false;
  let startX;
  let scrollLeft;

  const onMouseDown = (e) => {
    isDown = true;
    containerRef.current.style.cursor = 'grabbing';
    startX = e.pageX - containerRef.current.offsetLeft;
    scrollLeft = containerRef.current.scrollLeft;
  };
  const onMouseLeave = () => {
    isDown = false;
    containerRef.current.style.cursor = 'grab';
  };
  const onMouseUp = () => {
    isDown = false;
    containerRef.current.style.cursor = 'grab';
  };
  const onMouseMove = (e) => {
    if (!isDown) return;
    e.preventDefault();
    const x = e.pageX - containerRef.current.offsetLeft;
    const walk = (x - startX) * 2;
    containerRef.current.scrollLeft = scrollLeft - walk;
  };

  // ===== Fade-in =====
  useEffect(() => {
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) entry.target.classList.add('show');
        });
      },
      { threshold: 0.2 }
    );

    fadeRefs.current.forEach((el) => {
      if (el) observer.observe(el);
    });

    return () => {
      fadeRefs.current.forEach((el) => {
        if (el) observer.unobserve(el);
      });
    };
  }, []);

  fadeRefs.current = [];

  return (
    <div style={{ position: 'relative', zIndex: 1 }}>
      <Header />

      {/* Категорії */}
      <div
        className="categories-container fade-in"
        ref={(el) => el && fadeRefs.current.push(el)}
        style={{
          display: 'flex',
          gap: '30px',
          flexWrap: 'wrap',
          justifyContent: 'center',
          alignItems: 'center',
          textAlign: 'center',
          marginTop: '20px',
          marginBottom: '20px',
          position: 'relative',
          zIndex: 20,
        }}
      >
        {/* Категорія зі спадним меню */}
        <div
          style={{
            position: 'relative',
            cursor: 'pointer',
            zIndex: 30,
          }}
          className="category-dropdown"
        >
          <p
            className="category-title"
            style={{
              fontSize: '1.2rem',
              fontWeight: 'bold',
              margin: 0,
              position: 'relative',
              zIndex: 30,
            }}
          >
            Спорядження
          </p>

          <div
            className="dropdown-menu"
            style={{
              position: 'absolute',
              top: '100%',
              left: 0,
              background: 'white',
              borderRadius: '10px',
              boxShadow: '0 4px 8px rgba(0,0,0,0.15)',
              zIndex: 9999,
              pointerEvents: 'auto', // щоб клік проходив
              padding: '6px 0',
              minWidth: '260px',
            }}
          >
            {subCategories.map((sub, i) => (
              <div key={i} className="dropdown-item-wrapper">
                {/* якщо є href — рендеримо Link, інакше простий текст */}
                {sub.href ? (
                  <Link
                    href={sub.href}
                    className="dropdown-item"
                    style={{
                      display: 'block',
                      fontSize: '1.1rem',
                      fontWeight: 'bold',
                      padding: '8px 16px',
                      textDecoration: 'none',
                      color: '#000',
                    }}
                    onMouseEnter={(e) => (e.currentTarget.style.color = '#C49C6B')}
                    onMouseLeave={(e) => (e.currentTarget.style.color = '#000')}
                  >
                    {sub.name}
                  </Link>
                ) : (
                  <p
                    className="dropdown-item"
                    style={{
                      fontSize: '1.1rem',
                      fontWeight: 'bold',
                      padding: '8px 16px',
                      margin: 0,
                      cursor: 'default',
                    }}
                  >
                    {sub.name}
                  </p>
                )}

                {sub.subItems && (
                  <div
                    className="sub-dropdown"
                    style={{
                      marginLeft: '20px',
                      background: '#f8f8f8',
                      borderRadius: '6px',
                      padding: '6px',
                    }}
                  >
                    {sub.subItems.map((item, j) => (
                      <p
                        key={j}
                        className="sub-dropdown-item"
                        style={{
                          fontSize: '1rem',
                          margin: 0,
                          padding: '4px 8px',
                          cursor: 'pointer',
                        }}
                      >
                        {item}
                      </p>
                    ))}
                  </div>
                )}
              </div>
            ))}
          </div>
        </div>

        {/* Інші верхні категорії праворуч */}
        {categories.slice(1).map((cat, i) => (
          <p
            key={i}
            className="category-title"
            style={{
              fontSize: '1.2rem',
              fontWeight: 'bold',
              margin: 0,
              cursor: 'pointer',
              position: 'relative',
              zIndex: 20,
            }}
          >
            {cat}
          </p>
        ))}
      </div>

      {/* Банер */}
      <div
        className="fade-in"
        ref={(el) => el && fadeRefs.current.push(el)}
        style={{
          display: 'flex',
          justifyContent: 'center',
          margin: '30px 0',
          position: 'relative',
          zIndex: 1,
        }}
      >
        <img
          src="/content/images/22/banner.png"
          alt="Банер Multitac"
          style={{
            width: '100%',
            maxWidth: '1920px',
            height: 'auto',
            borderRadius: '12px',
            boxShadow: '0 4px 15px rgba(0,0,0,0.2)',
          }}
        />
      </div>

      {/* === ХІТИ ПРОДАЖІВ === */}
      <div
        className="hit-products-background fade-in"
        ref={(el) => fadeRefs.current.push(el)}
        style={{
          padding: '30px 0',
          background: 'linear-gradient(135deg, #2E2E2E, #1C1C1C)',
        }}
      >
        <h2
          style={{
            textAlign: 'center',
            fontWeight: 'bold',
            fontSize: '28px',
            color: '#C4A76B',
            marginBottom: '20px',
          }}
        >
          Хіти продажів
        </h2>

        <div
          ref={containerRef}
          className="hit-products-container"
          onMouseDown={onMouseDown}
          onMouseLeave={onMouseLeave}
          onMouseUp={onMouseUp}
          onMouseMove={onMouseMove}
          style={{
            display: 'flex',
            overflowX: 'auto',
            gap: '20px',
            padding: '0 20px',
            cursor: 'grab',
            minHeight: '400px',
          }}
        >
          {Array.from({ length: 10 }).map((_, i) => (
            <div
              key={i}
              className="hit-product-item fade-in"
              ref={(el) => el && fadeRefs.current.push(el)}
              style={{
                flex: '0 0 220px',
                backgroundColor: '#C4A76B',
                borderRadius: '12px',
                padding: '10px',
                boxShadow: '0 4px 12px rgba(0,0,0,0.2)',
                position: 'relative',
                minHeight: '370px',
                color: '#fff',
                transition: 'transform 0.3s, box-shadow 0.3s',
              }}
            >
              <img
                src="/content/images/22/33639529242408.webp"
                alt={`Товар ${i + 1}`}
                style={{
                  width: '100%',
                  height: '180px',
                  objectFit: 'cover',
                  borderRadius: '8px',
                }}
              />
              <h3
                style={{
                  textAlign: 'center',
                  margin: '10px 0 5px',
                  color: '#fff',
                }}
              >
                Товар {i + 1}
              </h3>
              <p
                style={{
                  textAlign: 'center',
                  color: '#fff',
                  fontWeight: 'bold',
                }}
              >
                ₴{1000 + i * 50}
              </p>
              <button
                style={{
                  position: 'absolute',
                  bottom: '20px',
                  left: '50%',
                  transform: 'translateX(-50%)',
                  padding: '12px 20px',
                  border: 'none',
                  borderRadius: '8px',
                  backgroundColor: '#8A774B',
                  color: '#fff',
                  cursor: 'pointer',
                }}
              >
                Купити
              </button>
            </div>
          ))}
        </div>
      </div>

      {/* === БАНЕРИ ПІД ХІТАМИ === */}
      <div
        className="fade-in"
        ref={(el) => fadeRefs.current.push(el)}
        style={{
          display: 'flex',
          justifyContent: 'center',
          margin: '30px 0',
        }}
      >
        <img
          src="/content/images/22/Banner2.webp"
          alt="Банер Multitac"
          style={{
            width: '100%',
            maxWidth: '1920px',
            height: 'auto',
            borderRadius: '12px',
            boxShadow: '0 4px 15px rgba(0,0,0,0.2)',
          }}
        />
      </div>

      <div
        className="fade-in"
        ref={(el) => fadeRefs.current.push(el)}
        style={{
          display: 'flex',
          justifyContent: 'center',
          margin: '30px 0',
        }}
      >
        <img
          src="/content/images/22/3.jpg"
          alt="Банер Multitac 3"
          style={{
            width: '100%',
            maxWidth: '1920px',
            height: 'auto',
            borderRadius: '12px',
            boxShadow: '0 4px 15px rgba(0,0,0,0.2)',
          }}
        />
      </div>

      <Footer />
    </div>
  );
};

export default HomePage;
