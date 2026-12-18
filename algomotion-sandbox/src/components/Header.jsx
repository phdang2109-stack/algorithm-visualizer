import React from 'react';
import { NavLink, Link } from 'react-router-dom';
import './Header.css';

const navLabels = {
  vi: {
    home: 'Trang chủ',
    algorithms: 'Thuật toán',
    race: 'Chế độ đua',
    sandbox: 'Sandbox',
  },
  en: {
    home: 'Home',
    algorithms: 'Algorithms',
    race: 'Race Mode',
    sandbox: 'Sandbox',
  },
};

export default function Header({ lang = 'vi', onToggleLang }) {
  const t = navLabels[lang] || navLabels.vi;

  return (
    <header className="global-header">
      <div className="header-container">
        <Link to="/" className="header-logo">
          <span className="header-logo-badge">AM</span>
          <span>AlgoMotion</span>
        </Link>

        <nav className="header-nav" aria-label="Main Navigation">
          <NavLink
            to="/"
            end
            className={({ isActive }) => `header-link ${isActive ? 'active' : ''}`}
          >
            {t.home}
          </NavLink>
          <NavLink
            to="/algorithms"
            className={({ isActive }) => `header-link ${isActive ? 'active' : ''}`}
          >
            {t.algorithms}
          </NavLink>
          <NavLink
            to="/race"
            className={({ isActive }) => `header-link ${isActive ? 'active' : ''}`}
          >
            {t.race}
          </NavLink>
          <NavLink
            to="/sandbox"
            className={({ isActive }) => `header-link ${isActive ? 'active' : ''}`}
          >
            {t.sandbox}
          </NavLink>
        </nav>

        <div className="header-actions">
          <button
            type="button"
            className="lang-toggle-btn"
            onClick={onToggleLang}
            title="Switch Language / Đổi ngôn ngữ"
          >
            <span>🌐</span>
            <span>{lang === 'vi' ? 'VI' : 'EN'}</span>
          </button>
        </div>
      </div>
    </header>
  );
}