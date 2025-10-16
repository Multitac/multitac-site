'use client';
import Link from 'next/link';
import React from 'react';

export default function GearBar() {
  return (
    <div
      style={{
        background: '#fff',
        borderRadius: '14px',
        padding: '16px 20px',
        boxShadow: '0 6px 16px rgba(0,0,0,0.1)',
        marginTop: '12px'
      }}
    >
      <div style={{
        display: 'grid',
        gridTemplateColumns: 'repeat(3, minmax(0,1fr))',
        gap: '14px 28px'
      }}>
        {/* ГОЛОВНЕ: посилання на сторінку Плитоносок */}
        <Link href="/gear/plate-carriers" className="font-semibold hover:text-[#C49C6B]">
          Плитоноски
        </Link>

        <Link href="#" className="hover:opacity-80">Підсумки</Link>
        <Link href="#" className="hover:opacity-80">Сумки скиду</Link>
        <Link href="#" className="hover:opacity-80">Бронежилети</Link>
        <Link href="/gear/karematy" className="font-semibold hover:text-[#C49C6B]">
          Каремати тактичні
        </Link>
        <Link href="/gear/nakolinniki" className="hover:opacity-80">
          Наколінники/Налокітники
        </Link>
        <Link href="#" className="hover:opacity-80">Військові сумки, баули</Link>
        <Link href="#" className="hover:opacity-80">Тактичні пояси РПС</Link>
        <Link href="/gear/napashnyk" legacyBehavior>
        <a target="_blank" rel="noopener noreferrer" className="hover:opacity-80">
          Сумка-Напашник
        </a>
        </Link>
        <Link href="#" className="hover:opacity-80">Комплекти</Link>
        <Link href="#" className="hover:opacity-80">Ремені для зброї</Link>
      </div>
    </div>
  );
}
