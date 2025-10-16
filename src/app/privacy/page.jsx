'use client';
import React from 'react';
import Header from '../../components/Header';
import Footer from '../../components/Footer';
import Link from 'next/link';

export default function PrivacyPolicyPage() {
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
          <span style={{ fontWeight: '600' }}>Політика конфіденційності</span>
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
            Політика конфіденційності
          </h1>

          <p>
            Ця Політика конфіденційності персональних даних (далі – Політика) діє відносно всієї інформації,
            яку інтернет-магазин <strong>«Multitac.ua»</strong>, розташований на доменному імені
            <a href="https://multitac.com.ua/" target="_blank" style={{ color: '#8A774B', textDecoration: 'none' }}>
              {' '}https://multitac.com.ua/
            </a>, може отримати про Користувача під час використання сайту.
          </p>

          <h3 style={{ color: '#C4A76B', marginTop: '25px' }}>1. Визначення термінів</h3>
          <ul style={{ marginLeft: '20px' }}>
            <li>
              <strong>Адміністрація сайту</strong> – уповноважені співробітники, які здійснюють обробку персональних даних.
            </li>
            <li>
              <strong>Персональні дані</strong> – будь-яка інформація, що стосується певної фізичної особи.
            </li>
            <li>
              <strong>Обробка персональних даних</strong> – будь-яка дія з персональними даними: збір, зберігання, використання тощо.
            </li>
            <li>
              <strong>Cookies</strong> – невеликий фрагмент даних, який зберігається на комп’ютері користувача.
            </li>
            <li>
              <strong>IP-адреса</strong> – унікальна мережева адреса пристрою в Інтернеті.
            </li>
          </ul>

          <h3 style={{ color: '#C4A76B', marginTop: '25px' }}>2. Загальні положення</h3>
          <p>
            Використання Користувачем сайту означає згоду з цією Політикою та умовами обробки персональних даних.
            У разі незгоди Користувач повинен припинити використання сайту.
          </p>

          <h3 style={{ color: '#C4A76B', marginTop: '25px' }}>3. Предмет політики конфіденційності</h3>
          <p>
            Ця Політика визначає зобов’язання Адміністрації сайту щодо нерозголошення та забезпечення захисту персональних даних Користувача.
          </p>

          <h3 style={{ color: '#C4A76B', marginTop: '25px' }}>4. Мета збору персональної інформації</h3>
          <ul style={{ marginLeft: '20px' }}>
            <li>Оформлення замовлень і укладання договорів купівлі-продажу.</li>
            <li>Зворотний зв’язок із Користувачем.</li>
            <li>Інформування про стан замовлень.</li>
            <li>Покращення якості обслуговування.</li>
            <li>Розсилка оновлень і спеціальних пропозицій за згодою користувача.</li>
          </ul>

          <h3 style={{ color: '#C4A76B', marginTop: '25px' }}>5. Зобов’язання сторін</h3>
          <ul style={{ marginLeft: '20px' }}>
            <li>Користувач зобов’язаний надавати достовірні персональні дані.</li>
            <li>
              Адміністрація сайту зобов’язується використовувати отримані дані лише в межах цілей, визначених цією Політикою.
            </li>
          </ul>

          <h3 style={{ color: '#C4A76B', marginTop: '25px' }}>6. Відповідальність сторін</h3>
          <p>
            Адміністрація сайту несе відповідальність за збитки, спричинені неправомірним використанням персональних даних,
            якщо інше не передбачено законодавством України.
          </p>

          <h3 style={{ color: '#C4A76B', marginTop: '25px' }}>7. Вирішення спорів</h3>
          <p>
            До звернення в суд обов’язковим є пред’явлення письмової претензії. Відповідь на неї надається протягом 30 календарних днів.
          </p>

          <h3 style={{ color: '#C4A76B', marginTop: '25px' }}>8. Додаткові умови</h3>
          <p>
            Адміністрація сайту має право вносити зміни до цієї Політики без згоди користувачів. Нова редакція набирає чинності
            з моменту її розміщення на сайті. Усі запитання можна надсилати на адресу:
            <br />
            📧 <a href="mailto:multitac.help@gmail.com" style={{ color: '#8A774B', textDecoration: 'none' }}>multitac.help@gmail.com</a>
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
