'use client';
import React from 'react';
import Link from 'next/link';

export default function Menu() {
  const menuItems = [
    { name: 'Про нас', href: '/about' },
    { name: 'Доставка та оплата', href: '/delivery' },
    { name: 'Контакти', href: '/contacts' },
    { name: 'Співпраця ОПТ', href: '/wholesale' },
    { name: 'Політика конфіденційності', href: '/privacy' },
    { name: 'Обмін та повернення', href: '/returns' },
  ];

  const menuLinkStyle = {
    color: '#FFFFFF',
    textDecoration: 'none',
    transition: 'color 0.3s, transform 0.3s',
  };

  const menuLinkHoverStyle = {
    color: '#C4A76B',
    transform: 'scale(1.05)',
  };

  return (
    <nav style={{ display: 'flex', gap: '20px', flexWrap: 'wrap' }}>
      {menuItems.map((item, index) => (
        <Link
          key={index}
          href={item.href}
          style={menuLinkStyle}
          onMouseEnter={(e) => Object.assign(e.target.style, menuLinkHoverStyle)}
          onMouseLeave={(e) => Object.assign(e.target.style, menuLinkStyle)}
        >
          {item.name}
        </Link>
      ))}
    </nav>
  );
}
