'use client';

import React from 'react';
import { Autocomplete, TextField, InputAdornment } from '@mui/material';
import { Search } from '@mui/icons-material';
import Menu from './Menu';


export default function Header() {
  const menuItems = [
    'Про нас',
    'Доставка та оплата',
    'Контакти',
    'Співпраця ОПТ',
    'Політика конфіденційності',
    'Обмін та повернення',
  ];

  const searchOptions = ['Плитоноска', 'Тактичний ремінь', 'Ліхтарик на шолом', 'Рюкзак', 'Балістичний жилет'];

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
    <header
      style={{
        display: 'flex',
        alignItems: 'center',
        justifyContent: 'space-between',
        padding: '10px 20px',
        backgroundColor: '#8A774B',
        color: '#fff',
        flexWrap: 'wrap',
        gap: '10px',
      }}
    >
      {/* Логотип */}
      <div style={{ fontWeight: 'bold', fontSize: '24px' }}>Multitac</div>

      {/* Меню */}
      <Menu />

      {/* Пошук */}
      <div style={{ minWidth: '350px' }}>
        <Autocomplete
          freeSolo
          options={searchOptions}
          renderInput={(params) => (
            <TextField
              {...params}
              placeholder="Пошук..."
              size="small"
              variant="outlined"
              sx={{
                '& .MuiOutlinedInput-root': {
                  borderRadius: '25px',
                  backgroundColor: '#FFFFFF',
                  paddingRight: '8px',
                },
                '& .MuiOutlinedInput-input': {
                  padding: '8px 12px',
                },
                '& .MuiAutocomplete-endAdornment': {
                  right: 8,
                },
              }}
              InputProps={{
                ...params.InputProps,
                startAdornment: (
                  <InputAdornment position="start">
                    <Search style={{ color: '#8A774B' }} />
                  </InputAdornment>
                ),
              }}
            />
          )}
        />
      </div>

      {/* Номер телефону з popup */}
      <div
        className="phone-container"
        style={{
          position: 'relative',
          fontWeight: 'bold',
          fontSize: '18px',
          cursor: 'pointer',
        }}
      >
        +380987221190
        <div
          className="phone-popup"
          style={{
            position: 'absolute',
            top: '30px',
            right: 0,
            backgroundColor: '#fff',
            color: '#000',
            borderRadius: '8px',
            padding: '10px',
            boxShadow: '0 4px 8px rgba(0,0,0,0.2)',
            opacity: 0,
            visibility: 'hidden',
            transition: 'opacity 0.3s ease, transform 0.3s ease',
            transform: 'translateY(-10px)',
            minWidth: '200px',
            textAlign: 'left',
            zIndex: 10,
          }}
        >
          <p style={{ margin: 0 }}>multitac.help@gmail.com</p>
          <p style={{ margin: '5px 0 0 0' }}>Передзвонити вам?</p>
        </div>
      </div>
    </header>
  );
}
