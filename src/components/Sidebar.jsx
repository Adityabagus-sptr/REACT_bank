import React, { useState } from 'react';
import './Sidebar.css';

const Sidebar = ({ activeItem, onItemClick }) => {
  const menuItems = [
    { id: 'dashboard', icon: '📊', label: 'Dashboard' },
    { id: 'accounts', icon: '👥', label: 'Akun Nasabah' },
    { id: 'transactions', icon: '💳', label: 'Transaksi' },
    { id: 'loans', icon: '💰', label: 'Pinjaman' },
    { id: 'deposits', icon: '🏦', label: 'Deposito' },
    { id: 'cards', icon: '💳', label: 'Kartu Kredit' },
    { id: 'reports', icon: '📈', label: 'Laporan' },
    { id: 'settings', icon: '⚙️', label: 'Pengaturan' },
  ];

  return (
    <aside className="sidebar">
      <nav className="sidebar-nav">
        <ul className="nav-list">
          {menuItems.map((item) => (
            <li key={item.id} className="nav-item">
              <button
                className={`nav-link ${activeItem === item.id ? 'active' : ''}`}
                onClick={() => onItemClick(item.id)}
              >
                <span className="nav-icon">{item.icon}</span>
                <span className="nav-label">{item.label}</span>
              </button>
            </li>
          ))}
        </ul>
      </nav>
      
      <div className="sidebar-footer">
        <div className="bank-info">
          <div className="bank-status">
            <div className="status-indicator online"></div>
            <span>Sistem Online</span>
          </div>
          <div className="bank-hours">
            <span>🕒 08:00 - 16:00 WIB</span>
          </div>
        </div>
      </div>
    </aside>
  );
};

export default Sidebar;
