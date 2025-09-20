import React from 'react';
import './Header.css';

const Header = () => {
  return (
    <header className="header">
      <div className="header-left">
        <div className="logo">
          <span className="logo-icon">🏦</span>
          <span className="logo-text">Bank Dashboard</span>
        </div>
      </div>
      
      <div className="header-center">
        <div className="search-bar">
          <input type="text" placeholder="Cari transaksi, nasabah, atau layanan..." />
          <button className="search-btn">🔍</button>
        </div>
      </div>
      
      <div className="header-right">
        <div className="notifications">
          <button className="notification-btn">🔔</button>
          <span className="notification-badge">3</span>
        </div>
        
        <div className="user-profile">
          <div className="user-avatar">
            <img src="https://via.placeholder.com/40x40/4F46E5/FFFFFF?text=AD" alt="Admin" />
          </div>
          <div className="user-info">
            <span className="user-name">Admin Bank</span>
            <span className="user-role">Manager</span>
          </div>
        </div>
      </div>
    </header>
  );
};

export default Header;
