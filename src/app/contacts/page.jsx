'use client';
import React from 'react';
import Header from '../../components/Header';
import Footer from '../../components/Footer';
import Link from 'next/link';

export default function ContactsPage() {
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
          <span style={{ fontWeight: '600' }}>Контакти</span>
        </nav>

        {/* Основний контент */}
        <section
          style={{
            background: '#fff',
            borderRadius: '16px',
            boxShadow: '0 8px 25px rgba(0,0,0,0.1)',
            padding: '40px 50px',
            maxWidth: '900px',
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
            Контакти
          </h1>

          <div style={{ display: 'flex', flexWrap: 'wrap', gap: '40px', justifyContent: 'space-between' }}>
            <div>
              <p style={{ fontSize: '1.1rem', fontWeight: '600', color: '#8A774B', marginBottom: '5px' }}>
                Телефон:
              </p>
              <a
                href="tel:+380987221190"
                style={{
                  textDecoration: 'none',
                  color: '#333',
                  fontSize: '1.05rem',
                  display: 'inline-block',
                  transition: 'transform 0.2s',
                }}
                onMouseEnter={(e) => (e.target.style.transform = 'scale(1.05)')}
                onMouseLeave={(e) => (e.target.style.transform = 'scale(1)')}
              >
                +380987221190
              </a>

              <br />
              <button
                style={{
                  marginTop: '15px',
                  backgroundColor: '#C4A76B',
                  border: 'none',
                  borderRadius: '30px',
                  padding: '10px 20px',
                  color: '#fff',
                  fontWeight: '600',
                  cursor: 'pointer',
                  transition: 'all 0.3s',
                }}
                onMouseEnter={(e) => (e.target.style.backgroundColor = '#8A774B')}
                onMouseLeave={(e) => (e.target.style.backgroundColor = '#C4A76B')}
              >
                Замовити дзвінок
              </button>

              <p style={{ marginTop: '20px', fontSize: '1rem' }}>
                📧{' '}
                <a
                  href="mailto:multitac.help@gmail.com"
                  style={{ color: '#8A774B', textDecoration: 'none', fontWeight: '500' }}
                >
                  multitac.help@gmail.com
                </a>
              </p>
            </div>

            <div>
              <h3 style={{ color: '#C4A76B', marginBottom: '10px' }}>Адреса</h3>
              <p style={{ fontSize: '1rem', color: '#333', lineHeight: '1.6' }}>
                03117 м. Київ, проспект Перемоги, 67<br />
                <em>Увага! Видача зі складу тільки за попереднім замовленням.</em>
              </p>

              <p style={{ fontSize: '1rem', color: '#333', marginTop: '15px' }}>
                <strong>Контакти для співпраці:</strong>
                <br />
                +380 68 867 03 07 (Максим)
              </p>
            </div>
          </div>

          <hr style={{ margin: '30px 0', border: 'none', borderTop: '1px solid #ddd' }} />

          <p style={{ fontSize: '1rem', color: '#333' }}>
            <strong>ФОП:</strong> Гулак Катерина Олексіївна
          </p>
          <p style={{ fontSize: '1rem', color: '#333', marginTop: '10px' }}>
            <strong>Адреса складу:</strong> 03117 м. Київ, проспект Перемоги, 67
          </p>
          <p style={{ fontSize: '0.95rem', color: '#555', marginTop: '5px', fontStyle: 'italic' }}>
            Увага! Видача зі складу тільки за попереднім замовленням.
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
