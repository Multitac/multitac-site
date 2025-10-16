'use client';
import React from 'react';
import Header from '../../components/Header';
import Footer from '../../components/Footer';
import Link from 'next/link';

export default function DeliveryPage() {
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
          <span style={{ fontWeight: '600' }}>Доставка та оплата</span>
        </nav>

        {/* Основний контент */}
        <section
          className="delivery-block"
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
            Доставка та оплата
          </h1>

          <h3 style={{ color: '#C4A76B', marginTop: '20px' }}>🚚 Доставка</h3>
          <p
            style={{
              color: '#333',
              fontSize: '1.05rem',
              lineHeight: '1.8',
              marginBottom: '18px',
            }}
          >
            Ми здійснюємо доставку по всій території України за допомогою компанії
            <strong> “Нова Пошта”</strong>. Термін доставки зазвичай складає від 1 до 3 днів
            залежно від вашого населеного пункту.
          </p>
          <ul style={{ marginLeft: '20px', color: '#333', lineHeight: '1.8' }}>
            <li>Відправлення здійснюється щодня (крім неділі).</li>
            <li>Доставка до відділення або кур'єром за вашою адресою.</li>
            <li>Після відправки ви отримуєте SMS із номером ТТН для відстеження посилки.</li>
          </ul>

          <h3 style={{ color: '#C4A76B', marginTop: '25px' }}>💳 Оплата</h3>
          <p
            style={{
              color: '#333',
              fontSize: '1.05rem',
              lineHeight: '1.8',
            }}
          >
            Ви можете обрати зручний для вас спосіб оплати:
          </p>
          <ul style={{ marginLeft: '20px', color: '#333', lineHeight: '1.8' }}>
            <li><strong>Післяплата</strong> — оплата при отриманні товару.</li>
            <li><strong>Передоплата</strong> — на банківську картку або рахунок.</li>
            <li><strong>Для оптових клієнтів</strong> — можливий безготівковий розрахунок із ПДВ.</li>
          </ul>

          <p
            style={{
              color: '#555',
              marginTop: '25px',
              fontStyle: 'italic',
              textAlign: 'center',
            }}
          >
            Ми гарантуємо швидку обробку замовлень і надійну доставку в будь-яку точку України.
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

      {/* Анімації */}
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
