'use client';
import React from 'react';
import Header from '../../components/Header';
import Footer from '../../components/Footer';
import Link from 'next/link';

export default function ReturnsPage() {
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
          <span style={{ fontWeight: '600' }}>Обмін та повернення</span>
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
            lineHeight: '1.75',
            color: '#333',
            fontSize: '1rem',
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
            Обмін та повернення
          </h1>

          <h3 style={{ color: '#C4A76B', marginTop: '10px' }}>Правила обміну-повернення товарів</h3>
          <p>
            Компанія здійснює повернення та обмін товарів належної якості згідно із Законом «Про захист прав споживачів».
            Ми пропонуємо вам понад 50 популярних товарів. Для вашого комфорту ми залишаємо за вами право повернути або обміняти товар,
            який не виправдав очікування.
          </p>

          <p style={{ color: '#8A774B', fontWeight: '600' }}>Увага!</p>
          <p>
            Якщо товар не виправдав ваших очікувань, ви можете його повернути. Обмін та повернення можливі протягом 14 днів із моменту отримання.
            Зворотна доставка здійснюється за рахунок покупця.
          </p>

          <h3 style={{ color: '#C4A76B', marginTop: '25px' }}>Товар проходить два етапи перевірки:</h3>
          <ol style={{ marginLeft: '20px' }}>
            <li>Виробником.</li>
            <li>Покупцем при отриманні у відділенні транспортної компанії.</li>
          </ol>

          <p>
            У разі виявлення пошкодження чи дефектів товар набуває статусу неналежної якості. Якщо після отримання посилки ви бажаєте
            повернути або обміняти товар, напишіть на{' '}
            <a href="mailto:multitac.help@gmail.com" style={{ color: '#8A774B', textDecoration: 'none' }}>
              multitac.help@gmail.com
            </a>
            {' '}із зазначенням причини, контактних даних і номера ТТН.
          </p>

          <p>
            Заявки на повернення розглядаються від 2 до 14 робочих днів. Після перевірки кошти повертаються на картку або здійснюється заміна.
            Для консультації телефонуйте: <strong>+380987221190</strong>
          </p>

          <h3 style={{ color: '#C4A76B', marginTop: '25px' }}>Умови обміну/повернення товару належної якості:</h3>
          <ul style={{ marginLeft: '20px' }}>
            <li>Претензії щодо товарів приймаються виключно письмово.</li>
            <li>Повертається лише новий товар із збереженою упаковкою.</li>
            <li>Оплата пошти та доставки товару лежить на покупцеві.</li>
          </ul>

          <h3 style={{ color: '#C4A76B', marginTop: '25px' }}>Обмін неможливий, якщо:</h3>
          <ul style={{ marginLeft: '20px' }}>
            <li>Товар має сліди використання (потертості, плями тощо).</li>
            <li>Відсутня частина комплекту або товар пошкоджено.</li>
            <li>
              Виріб належить до категорій, визначених законодавством як такі, що не підлягають обміну та поверненню.
            </li>
          </ul>

          <p style={{ marginTop: '25px', fontStyle: 'italic', color: '#555' }}>
            Відповідно до Закону України «Про захист прав споживачів», магазин може відмовити у поверненні товарів належної якості,
            якщо вони входять до переліку таких, що не підлягають обміну.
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
