import React from 'react';
import './QuickActions.css';

const QuickActions = ({ onActionClick }) => {
  const actions = [
    {
      id: 'balance',
      title: 'Cek Saldo',
      icon: '💰',
      color: 'blue',
      description: 'Lihat saldo rekening'
    },
    {
      id: 'statement',
      title: 'Mutasi Rekening',
      icon: '📄',
      color: 'green',
      description: 'Download mutasi rekening'
    },
    {
      id: 'card',
      title: 'Kartu Kredit',
      icon: '💳',
      color: 'purple',
      description: 'Kelola kartu kredit'
    },
    {
      id: 'investment',
      title: 'Investasi',
      icon: '📈',
      color: 'orange',
      description: 'Produk investasi'
    },
    {
      id: 'insurance',
      title: 'Asuransi',
      icon: '🛡️',
      color: 'red',
      description: 'Produk asuransi'
    },
    {
      id: 'support',
      title: 'Bantuan',
      icon: '🎧',
      color: 'teal',
      description: 'Hubungi customer service'
    }
  ];

  return (
    <div className="quick-actions">
      <h3>Layanan Cepat</h3>
      <div className="actions-grid">
        {actions.map((action) => (
          <button
            key={action.id}
            className={`action-card ${action.color}`}
            onClick={() => onActionClick(action.id)}
          >
            <div className="action-icon">
              <span>{action.icon}</span>
            </div>
            <div className="action-content">
              <h4>{action.title}</h4>
              <p>{action.description}</p>
            </div>
          </button>
        ))}
      </div>
    </div>
  );
};

export default QuickActions;
