'use client';
import React from 'react';
import Header from '../../components/Header';
import Footer from '../../components/Footer';
import Link from 'next/link';

export default function AboutPage() {
  return (
    <>
      <Header />

      <main
        style={{
          fontFamily: "'Unbounded', sans-serif",
          background: 'linear-gradient(180deg, #f8f7f4, #e9e3d1)',
          minHeight: '100vh',
          padding: '60px 20px',
          display: 'flex',
          flexDirection: 'column',
          alignItems: 'center',
        }}
      >
        {/* 🥖 Хлібні крихти */}
        <nav
          className="breadcrumbs"
          style={{
            fontSize: '0.95rem',
            color: '#8A774B',
            marginBottom: '30px',
            display: 'flex',
            alignItems: 'center',
            gap: '6px',
            background: '#fff',
            padding: '10px 18px',
            borderRadius: '30px',
            boxShadow: '0 4px 10px rgba(0,0,0,0.08)',
          }}
        >
          <Link
            href="/"
            style={{
              textDecoration: 'none',
              color: '#8A774B',
              fontWeight: '600',
              transition: 'color 0.3s ease',
            }}
          >
            Головна
          </Link>
          <span style={{ color: '#C4A76B' }}>›</span>
          <span style={{ fontWeight: '600' }}>Про нас</span>
        </nav>

        {/* Основний контент */}
        <section
          className="about-block"
          style={{
            background: '#fff',
            borderRadius: '16px',
            boxShadow: '0 8px 25px rgba(0,0,0,0.1)',
            padding: '40px 50px',
            maxWidth: '900px',
            textAlign: 'left',
            opacity: 0,
            transform: 'translateY(30px)',
            animation: 'fadeInSmooth 1s ease-out forwards',
          }}
        >
          <h1
            style={{
              color: '#8A774B',
              fontSize: '2.2rem',
              fontWeight: '700',
              textAlign: 'center',
              marginBottom: '30px',
            }}
          >
            Про нас
          </h1>

          <p
            style={{
              color: '#333',
              fontSize: '1.05rem',
              lineHeight: '1.8',
              marginBottom: '18px',
            }}
          >
            Ми команда, яка створює якісне та практичне військове спорядження з доступною ціною.
            Наша мета — забезпечити надійність і комфорт кожного бійця. Ми вдосконалюємось постійно,
            враховуємо відгуки військових і використовуємо оригінальну тканину Cordura USA 1000D.
          </p>

          <p
            style={{
              color: '#333',
              fontSize: '1.05rem',
              lineHeight: '1.8',
              marginBottom: '18px',
            }}
          >
            Ми постійно розвиваємось, тестуємо нові матеріали й технології, щоб спорядження служило
            довго та витримувало будь-які умови. Ми не просто продаємо речі — ми допомагаємо нашим
            захисникам відчувати впевненість у кожному русі.
          </p>

          <p
            style={{
              color: '#333',
              fontSize: '1.05rem',
              lineHeight: '1.8',
            }}
          >
            Виробництво знаходиться в Україні, і ми пишаємось цим. Ми відшиваємо продукцію під замовлення,
            забезпечуємо швидку доставку і завжди відкриті до співпраці.
          </p>
        </section>

        <div
          className="line-decor"
          style={{
            marginTop: '50px',
            height: '4px',
            width: '80px',
            background: '#C4A76B',
            borderRadius: '4px',
            animation: 'slideIn 1s ease-out forwards',
          }}
        ></div>
      </main>

      <Footer />

      <style jsx>{`
        @keyframes fadeInSmooth {
          0% {
            opacity: 0;
            transform: translateY(30px);
          }
          100% {
            opacity: 1;
            transform: translateY(0);
          }
        }

        @keyframes slideIn {
          0% {
            width: 0;
            opacity: 0;
          }
          100% {
            width: 80px;
            opacity: 1;
          }
        }
      `}</style>
    </>
  );
}
