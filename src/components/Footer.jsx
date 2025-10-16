'use client';
import React from 'react';
import Image from 'next/image';

export default function Footer() {
  const logoWidth = 280;  // ширина логотипу
  const logoHeight = 280  // висота логотипу

  return (
    <footer
      style={{
        backgroundColor: '#000000',
        color: '#FFFFFF',
        padding: '40px 20px',
        display: 'flex',
        alignItems: 'flex-start',
        fontFamily: 'Arial, sans-serif',
        fontSize: '15px',
        lineHeight: '1.6',
        gap: '40px',
        flexWrap: 'wrap',
      }}
    >
      {/* Логотип зліва */}
      <div style={{ flex: "0 0 auto", display: 'flex', alignItems: 'center' }}>
        <Image
          src="/content/images/22/2.png"
          alt="Multitac Logo"
          width={logoWidth}
          height={logoHeight}
          unoptimized
        />
      </div>

      {/* Контент праворуч від логотипу */}
      <div style={{
        display: 'flex',
        flex: 1,
        justifyContent: 'space-between',
        flexWrap: 'wrap',
        gap: '40px',
        marginLeft: '40px'
      }}>
        {/* 1-й стовпчик */}
        <div>
          {['Каталог','Спорядження','Шоломи та комплектуючі','Захисне спорядження','Сітки','Спальні мішки та плащі','Одяг','Розпродаж','Туристичне спорядження']
          .map((item, i) => (<p key={i} className="footer__item">{item}</p>))}
        </div>

        {/* 2-й стовпчик */}
        <div>
          {['Клієнтам','Вхід до кабінету','Про нас','Доставка та оплата','Контакти','Співпраця ОПТ','Блог','Політика конфіденційності','Обмін та повернення']
          .map((item, i) => (<p key={i} className="footer__item">{item}</p>))}
        </div>

        {/* 3-й стовпчик */}
        <div>
          {['Контактна інформація','+380987221190','Передзвонити вам?','multitac.help@gmail.com']
          .map((item, i) => (<p key={i} className="footer__item">{item}</p>))}
        </div>

        {/* 4-й стовпчик */}
        <div>
          {['03117 м. Київ, проспект Перемоги, 67','Увага! Видача зі складу тільки за попереднім замовленням','Контакти для співпраці','+380 68 867 03 07','Мапа проїзду']
          .map((item, i) => (<p key={i} className="footer__item">{item}</p>))}
        </div>
      </div>
    </footer>
  );
}
