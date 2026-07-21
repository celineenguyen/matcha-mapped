import React from 'react';
import './Header.css';

export default function Header({ page, onGoToMap, onGoHome, onGoToSaved }) {
  return (
    <header className="header">
      <div className="header-logo" onClick={onGoHome} style={{ cursor: 'pointer' }}>
        <span className="logo-icon">🍵</span>
        <div>
          <h1 className="logo-title">matcha map</h1>
          <p className="logo-sub">specialty cafés · OC & SD</p>
        </div>
      </div>
      <nav className="header-nav">
        <button
          className={`nav-btn ${page === 'home' ? 'nav-btn--active' : ''}`}
          onClick={onGoHome}
        >
          picks
        </button>
        <button
          className={`nav-btn ${page === 'saved' ? 'nav-btn--active' : ''}`}
          onClick={onGoToSaved}
        >
          🌟 saved
        </button>
        <button
          className={`nav-btn ${page === 'map' ? 'nav-btn--active' : ''}`}
          onClick={onGoToMap}
        >
          🗺 map
        </button>
      </nav>
    </header>
  );
}