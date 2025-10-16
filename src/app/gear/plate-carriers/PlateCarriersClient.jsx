'use client';
import React, { useMemo, useState } from 'react';
import Link from 'next/link';
import { usePathname } from 'next/navigation'; // ✅ додано

// Функція для видалення дублікатів (унікальні значення у фільтрах)
function uniq(list) {
  return Array.from(new Set(list.filter(Boolean)));
}

export default function PlateCarriersClient({ productsData = [] }) {
  const pathname = usePathname(); // ✅ хук для визначення активної сторінки

  // ---- стани фільтрів ----
  const [priceMin, setPriceMin] = useState('');
  const [priceMax, setPriceMax] = useState('');
  const [brand, setBrand] = useState('');
  const [purpose, setPurpose] = useState('');
  const [color, setColor] = useState('');
  const [material, setMaterial] = useState('');
  const [quickDrop, setQuickDrop] = useState('');
  const [sort, setSort] = useState('popularity');
  const [view, setView] = useState('grid');


  const brands = useMemo(() => uniq(productsData.map(p => p.Brand || p.brand)), [productsData]);
  const colors = useMemo(() => uniq(productsData.map(p => p.Color || p.color)), [productsData]);
  const materials = useMemo(() => uniq(productsData.map(p => p.Material || p.material)), [productsData]);

  const filtered = useMemo(() => {
    let arr = [...productsData];
    if (priceMin !== '') arr = arr.filter(p => (p.priceUAH ?? 0) >= Number(priceMin));
    if (priceMax !== '') arr = arr.filter(p => (p.priceUAH ?? 0) <= Number(priceMax));
    if (brand) arr = arr.filter(p => (p.Brand || p.brand) === brand);
    if (color) arr = arr.filter(p => (p.Color || p.color) === color);
    if (material) arr = arr.filter(p => (p.Material || p.material) === material);
    if (quickDrop === 'yes') arr = arr.filter(p => Boolean(p.QuickRelease));
    if (quickDrop === 'no') arr = arr.filter(p => !p.QuickRelease);

    switch (sort) {
      case 'priceAsc':  arr.sort((a,b)=> (a.priceUAH??0)-(b.priceUAH??0)); break;
      case 'priceDesc': arr.sort((a,b)=> (b.priceUAH??0)-(a.priceUAH??0)); break;
      case 'newest':    arr.sort((a,b)=> (b.createdAt??0)-(a.createdAt??0)); break;
      default: break; // popularity
    }
    return arr;
  }, [brand,color,material,priceMin,priceMax,quickDrop,sort,productsData]);

  const ProductCard = ({ p }) => {
    // єдина точка істини для знижки
    const disc =
      Number(p.discount ?? p.Discount) ||
      (p.oldPriceUAH && p.priceUAH
        ? Math.max(0, Math.round((1 - Number(p.priceUAH) / Number(p.oldPriceUAH)) * 100))
        : 0);

    return (
      <div
        style={{
          position: 'relative',
          background: '#fff',
          borderRadius: 12,
          border: '1px solid #e7e7e7',
          padding: 14,
          boxShadow: '0 6px 16px rgba(0,0,0,.08)',
          transition: 'transform .25s ease, box-shadow .25s ease',
          display: 'flex',
          flexDirection: view === 'list' ? 'row' : 'column',
          gap: 12,
        }}
        onMouseEnter={(e) => {
          e.currentTarget.style.transform = 'translateY(-6px)';
          e.currentTarget.style.boxShadow = '0 16px 36px rgba(0,0,0,.14)';
          const img = e.currentTarget.querySelector('img');
          if (img) img.style.transform = 'scale(1.04)';
        }}
        onMouseLeave={(e) => {
          e.currentTarget.style.transform = 'translateY(0)';
          e.currentTarget.style.boxShadow = '0 6px 16px rgba(0,0,0,.08)';
          const img = e.currentTarget.querySelector('img');
          if (img) img.style.transform = 'scale(1)';
        }}
      >
        {/* Медія-блок з фото + бейдж поверх фото */}
        <div
          style={{
            position: 'relative',
            width: view === 'list' ? 180 : '100%',
            aspectRatio: '1/1',
            overflow: 'hidden',
            borderRadius: 12,
            border: '1px solid #ececec',
          }}
        >
          <img
            src={p.images?.[0] || p.Images?.split('|')[0] || '/placeholder.webp'}
            alt={p.nameUA}
            style={{
              width: '100%',
              height: '100%',
              objectFit: 'cover',
              transition: 'transform .35s ease',
              borderRadius: 12,
              display: 'block',
            }}
          />

          {disc > 0 && (
            <span
              style={{
                position: 'absolute',
                top: 10,
                left: 10,
                zIndex: 2, // завжди поверх фото
                background: 'rgba(196, 155, 107, 0.82)', // трохи прозорий фірмовий
                color: '#fff',
                padding: '6px 10px',
                borderRadius: 8,
                fontSize: '0.85rem',
                fontWeight: 700,
                letterSpacing: '0.3px',
                boxShadow: '0 2px 6px rgba(0,0,0,0.25)',
                backdropFilter: 'blur(3px)', // м’яке “скло”
              }}
            >
              -{disc}%
            </span>
          )}
        </div>

        {/* Контент картки */}
        <div
          style={{
            flex: 1,
            display: 'flex',
            flexDirection: 'column',
            marginTop: view === 'grid' ? 6 : 0, // легкий відступ у grid
          }}
        >
          <div
            style={{
              fontWeight: 800,
              marginBottom: 6,
              lineHeight: 1.25,
              minHeight: '2.8em',
              overflow: 'hidden',
              textOverflow: 'ellipsis',
              display: '-webkit-box',
              WebkitLineClamp: 2,
              WebkitBoxOrient: 'vertical',
            }}
          >
            {p.nameUA}
          </div>

          <div
            style={{
              display: 'flex',
              alignItems: 'center',
              gap: 8,
              marginBottom: 6,
            }}
          >
            <span style={{ fontWeight: 900, fontSize: 18 }}>
              {Math.round(p.priceUAH)} грн
            </span>
            {!!p.oldPriceUAH && (
              <span style={{ textDecoration: 'line-through', opacity: 0.6 }}>
                {Math.round(p.oldPriceUAH)} грн
              </span>
            )}
          </div>

          <div style={{ fontSize: 13, color: '#666' }}>
            {(p.Color || p.color) ?? ''}
            {p.Material || p.material ? ' · ' + (p.Material || p.material) : ''}
            {p.QuickRelease ? ' · швидкий скидання' : ''}
          </div>

          <button
            style={{
              marginTop: 'auto',
              height: 42,
              border: 'none',
              borderRadius: 12,
              background: '#C49C6B',
              color: '#fff',
              fontWeight: 800,
              letterSpacing: '.2px',
              boxShadow: '0 6px 12px rgba(0,0,0,.08)',
              cursor: 'pointer',
              transition: 'all .2s ease',
            }}
            onMouseEnter={(e) => {
              e.currentTarget.style.transform = 'translateY(-1px)';
              e.currentTarget.style.background = '#5C3A21';
              e.currentTarget.style.boxShadow = '0 12px 24px rgba(0,0,0,.14)';
            }}
            onMouseLeave={(e) => {
              e.currentTarget.style.transform = 'translateY(0)';
              e.currentTarget.style.background = '#C49C6B';
              e.currentTarget.style.boxShadow = '0 6px 12px rgba(0,0,0,.08)';
            }}
          >
            Купити
          </button>
        </div>
      </div>
    );
  };

  return (
    <main className="mx-auto" style={{ maxWidth: 1280, padding: '20px' }}>
      <nav style={{ fontSize:14, opacity:0.7, marginBottom:8 }}>
        <Link href="/" style={{ textDecoration:'none' }}>Головна</Link> &nbsp;›&nbsp;
        <Link href="/gear" style={{ textDecoration:'none' }}>Спорядження</Link> &nbsp;›&nbsp;
        <span>Плитоноски</span>
      </nav>

      <header
        style={{
          textAlign: 'center',
          margin: '10px 0 20px',
          animation: 'fadeUp 0.6s ease both',
        }}
      >
        <h1
          style={{
            fontSize: '40px',
            fontWeight: '900',
            margin: '4px 0 6px',
            color: '#2f2f2f',
          }}
        >
          Плитоноски
        </h1>
        <p
          style={{
            color: '#666',
            fontSize: '16px',
            fontWeight: 500,
          }}
        />
      </header>

      {/* Шапка сторінки з центром (залишаю як було; без зміни шрифтів) */}
      <header
        style={{
          textAlign: 'center',
          margin: '10px 0 20px',
          animation: 'fadeUp 0.6s ease both',
        }}
      >
        <h1
          style={{
            fontSize: '40px',
            fontWeight: '900',
            margin: '4px 0 6px',
            color: '#3a3a3a',
          }}
        />
        <p
          style={{
            color: '#666',
            fontSize: '16px',
            fontWeight: '500',
          }}
        >
          Надійний захист · Готові до дії
        </p>
      </header>

      <div
        style={{
          display: 'flex',
          flexWrap: 'wrap',
          justifyContent: 'center',
          alignItems: 'center',
          gap: '10px 14px',
          marginBottom: '25px',
          textAlign: 'center',
        }}
      >
        {[
  { name: 'Плитоноски', href: '/gear/plate-carriers' },
  { name: 'Каремати тактичні', href: '/gear/karematy' },
  { name: 'Тактичні пояси РПС', href: '#' },
  { name: 'Підсумки', href: '#' },
  { name: 'Сумка-Напашник', href: '/gear/napashnyk' },
  { name: 'Сумки скиду', href: '#' },
  { name: 'Наколінники / Налокітники', href: '/gear/nakolinniki' },
  { name: 'Комплекти', href: '#' },
  { name: 'Бронежилети', href: '#' },
  { name: 'Військові сумки, баули', href: '#' },
  { name: 'Ремені для зброї', href: '#' },
].map((cat, i) => {      // ← ось тут відкривається функція
  const active = pathname === cat.href;   // ✅ цей рядок має бути саме тут

  return (                // ← і тільки тепер return
    <Link
      key={i}
      href={cat.href}
      style={{
        padding: '8px 14px',
        borderRadius: '999px',
        border: `1px solid ${active ? '#C49C6B' : '#ddd'}`,
        background: active ? '#EBDDC3' : '#fff',
        color: '#3a3a3a',
        fontWeight: 600,
        fontSize: '10px',
        fontFamily: "'Unbounded', sans-serif",
        textDecoration: 'none',
        boxShadow: '0 3px 6px rgba(0,0,0,0.05)',
        transition: 'all 0.2s ease',
      }}
    >
      {cat.name}
    </Link>
  );
})}

      </div>

      {/* Панель фільтрів — центр + скляний блок */}
      <div
        style={{
          position: 'sticky',
          top: 72,
          zIndex: 30,
          display: 'flex',
          flexWrap: 'wrap',
          justifyContent: 'center',
          alignItems: 'center',
          gap: 16,
          background: 'rgba(255,255,255,0.95)',
          backdropFilter: 'blur(10px)',
          border: '1px solid #e4e4e4',
          borderRadius: 16,
          padding: '14px 20px',
          margin: '24px auto 28px',
          boxShadow: '0 8px 24px rgba(0,0,0,0.08)',
          maxWidth: '1050px',
          transition: 'all .3s ease',
        }}
      >
        {/* Ціна */}
        <div style={{ display: 'flex', alignItems: 'center', gap: 6 }}>
          <span style={{ opacity: 0.8 }}>Ціна, грн</span>
          <input
            type="number"
            placeholder="від"
            value={priceMin}
            onChange={(e) => setPriceMin(e.target.value)}
            style={{
              height: 36,
              border: '1px solid #e7e7e7',
              borderRadius: 10,
              background: '#fff',
              padding: '0 12px',
              outline: 'none',
              minWidth: 110,
            }}
          />
          <input
            type="number"
            placeholder="до"
            value={priceMax}
            onChange={(e) => setPriceMax(e.target.value)}
            style={{
              height: 36,
              border: '1px solid #e7e7e7',
              borderRadius: 10,
              background: '#fff',
              padding: '0 12px',
              outline: 'none',
              minWidth: 110,
            }}
          />
        </div>

        {/* Селекти */}
        <Select label="Бренд" value={brand} onChange={setBrand} options={brands} />
        <Select label="Тип призначення" value={purpose} onChange={setPurpose} options={[]} disabled />
        <Select label="Колір" value={color} onChange={setColor} options={colors} />
        <Select label="Матеріал" value={material} onChange={setMaterial} options={materials} />
        <Select
          label="Швидкий скидання"
          value={quickDrop}
          onChange={setQuickDrop}
          options={[{ label: 'Так', value: 'yes' }, { label: 'Ні', value: 'no' }]}
        />

        {/* Сортування + вигляд */}
        <div style={{ display: 'flex', alignItems: 'center', gap: 10 }}>
          <span style={{ opacity: 0.8 }}>Сортування:</span>
          <select
            value={sort}
            onChange={(e) => setSort(e.target.value)}
            style={{
              height: 36,
              border: '1px solid #e7e7e7',
              borderRadius: 10,
              background: '#fff',
              padding: '0 12px',
              outline: 'none',
              minWidth: 190,
            }}
          >
            <option value="popularity">за популярністю</option>
            <option value="priceAsc">ціна: зростання</option>
            <option value="priceDesc">ціна: спадання</option>
            <option value="newest">новинки</option>
          </select>

          <span style={{ opacity: 0.8 }}>Відображення:</span>
          <button
            onClick={() => setView('grid')}
            aria-label="Grid"
            style={{
              width: 38,
              height: 34,
              borderRadius: 10,
              border: `1px solid ${view === 'grid' ? '#C49C6B' : '#e7e7e7'}`,
              background: view === 'grid' ? '#EBDDC3' : '#fff',
              cursor: 'pointer',
              transition: 'all .2s ease',
            }}
            onMouseEnter={(e) => (e.currentTarget.style.transform = 'translateY(-1px)')}
            onMouseLeave={(e) => (e.currentTarget.style.transform = 'translateY(0)')}
          >
            ▦
          </button>
          <button
            onClick={() => setView('list')}
            aria-label="List"
            style={{
              width: 38,
              height: 34,
              borderRadius: 10,
              border: `1px solid ${view === 'list' ? '#C49C6B' : '#e7e7e7'}`,
              background: view === 'list' ? '#EBDDC3' : '#fff',
              cursor: 'pointer',
              transition: 'all .2s ease',
            }}
            onMouseEnter={(e) => (e.currentTarget.style.transform = 'translateY(-1px)')}
            onMouseLeave={(e) => (e.currentTarget.style.transform = 'translateY(0)')}
          >
            ≡
          </button>
        </div>
      </div>

      {/* Грід товарів */}
      <div
        style={{
          display: 'grid',
          gap: 20,
          gridTemplateColumns:
            view === 'grid' ? 'repeat(4, minmax(0, 1fr))' : 'repeat(1, minmax(0, 1fr))',
          alignItems: 'stretch',
        }}
      >
        {filtered.map(p => <ProductCard key={p.slug || p.id || p.nameUA} p={p} />)}
      </div>

      {filtered.length===0 && (
        <div style={{ padding:'40px 0', textAlign:'center', opacity:0.7 }}>
          За обраними фільтрами товарів не знайдено.
        </div>
      )}
    </main>
  );
}

/* ------- helpers ------- */
function Select({ label, value, onChange, options = [], disabled }) {
  return (
    <div style={{ display:'flex', alignItems:'center', gap:6, opacity: disabled ? 0.5 : 1 }}>
      <span style={{ opacity:0.8 }}>{label}</span>
      <select disabled={disabled} value={value} onChange={e=>onChange(e.target.value)} style={{ ...input, width:180 }}>
        <option value="">всі</option>
        {options.map(opt => typeof opt === 'object'
          ? <option key={opt.value} value={opt.value}>{opt.label}</option>
          : <option key={opt} value={opt}>{opt}</option>
        )}
      </select>
    </div>
  );
}

const input = { height:34, border:'1px solid #ddd', borderRadius:8, padding:'0 10px', outline:'none', background:'#fff' };

function chip(active) {
  return {
    display:'inline-flex', alignItems:'center', gap:8, padding:'6px 10px',
    borderRadius:10, border:'1px solid ' + (active ? '#C49C6B' : '#ddd'),
    background: active ? '#EBDDC3' : '#fff', color:'#4b4b4b', fontWeight:600, textDecoration:'none'
  };
}
function viewBtn(active) {
  return { width:36, height:32, borderRadius:8, border:'1px solid ' + (active ? '#C49C6B' : '#ddd'),
           background: active ? '#EBDDC3' : '#fff', cursor:'pointer' };
}
