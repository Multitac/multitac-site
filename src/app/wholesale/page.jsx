'use client';
import React from 'react';
import Header from '../../components/Header';
import Footer from '../../components/Footer';
import Link from 'next/link';

export default function WholesalePage() {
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
          <span style={{ fontWeight: '600' }}>Співпраця ОПТ</span>
        </nav>

        {/* Основний контент */}
        <section
          style={{
            background: '#fff',
            borderRadius: '16px',
            boxShadow: '0 8px 25px rgba(0,0,0,0.1)',
            padding: '40px 50px',
            maxWidth: '950px',
            width: '100%',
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
            Співпраця ОПТ
          </h1>

          <p
            style={{
              color: '#333',
              fontSize: '1.05rem',
              lineHeight: '1.8',
              marginBottom: '18px',
            }}
          >
            Шукаєте якісне та доступне військове спорядження? <strong>MultiTac</strong> — український виробник, 
            що пропонує широкий асортимент амуніції та вигідні умови для співпраці.
          </p>

          <h3 style={{ color: '#C4A76B', marginTop: '25px' }}>Чому обирають MultiTac:</h3>
          <ul style={{ marginLeft: '20px', color: '#333', lineHeight: '1.8' }}>
            <li>Широкий асортимент: від тактичного одягу до спорядження.</li>
            <li>Висока якість: використовуємо найкращі матеріали Cordura та сучасні технології.</li>
            <li>Доступні ціни завдяки власному виробництву.</li>
            <li>Гнучкі умови співпраці: спеціальні знижки та умови для оптових клієнтів і дропшипінгу.</li>
          </ul>

          <h3 style={{ color: '#C4A76B', marginTop: '25px' }}>Що ми пропонуємо:</h3>
          <ul style={{ marginLeft: '20px', color: '#333', lineHeight: '1.8' }}>
            <li>Індивідуальні знижки залежно від кількості товару.</li>
            <li>Персональний менеджер для вашого замовлення.</li>
            <li>Гарантовано швидке виконання та відправка.</li>
            <li>Можливість виробництва під замовлення.</li>
          </ul>

          <h3 style={{ color: '#C4A76B', marginTop: '25px' }}>Як почати співпрацю:</h3>
          <ol style={{ marginLeft: '20px', color: '#333', lineHeight: '1.8' }}>
            <li>Ознайомтеся з асортиментом на сайті.</li>
            <li>Зв’яжіться з нашим менеджером для уточнення умов.</li>
            <li>Отримайте прайс-лист і почніть співпрацю!</li>
          </ol>

          <p
            style={{
              color: '#333',
              fontSize: '1rem',
              marginTop: '25px',
              lineHeight: '1.8',
            }}
          >
            📞 Телефон для зв’язку: <strong>+380 68 867 03 07 (Максим)</strong>
            <br />
            💬 Telegram: <strong>@Multi_Tac</strong>
          </p>

          <p
            style={{
              color: '#555',
              marginTop: '25px',
              fontStyle: 'italic',
              textAlign: 'center',
            }}
          >
            Ми будемо раді відповісти на всі ваші запитання та забезпечити вас найкращим спорядженням.
          </p>
        </section>

        <div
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
