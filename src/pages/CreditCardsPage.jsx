import React, { useState } from 'react';
import './PageStyles.css';

const CreditCardsPage = () => {
  const [searchTerm, setSearchTerm] = useState('');
  const [filterStatus, setFilterStatus] = useState('');
  const [filterType, setFilterType] = useState('');

  const [creditCards] = useState([
    {
      id: 'CC001',
      customerId: 'CUST001',
      customerName: 'John Doe',
      cardNumber: '4532-1234-5678-9012',
      cardType: 'Platinum',
      creditLimit: 50000000,
      availableCredit: 35000000,
      currentBalance: 15000000,
      minimumPayment: 750000,
      dueDate: '2024-02-15',
      status: 'active',
      issueDate: '2023-06-15',
      expiryDate: '2028-06-15',
      interestRate: 2.95,
      annualFee: 500000,
      lastPayment: '2024-01-15',
      lastPaymentAmount: 2000000
    },
    {
      id: 'CC002',
      customerId: 'CUST002',
      customerName: 'Jane Smith',
      cardNumber: '4532-9876-5432-1098',
      cardType: 'Gold',
      creditLimit: 25000000,
      availableCredit: 25000000,
      currentBalance: 0,
      minimumPayment: 0,
      dueDate: '2024-02-20',
      status: 'active',
      issueDate: '2023-08-20',
      expiryDate: '2028-08-20',
      interestRate: 3.25,
      annualFee: 300000,
      lastPayment: '2024-01-20',
      lastPaymentAmount: 1500000
    },
    {
      id: 'CC003',
      customerId: 'CUST003',
      customerName: 'Mike Johnson',
      cardNumber: '4532-5555-6666-7777',
      cardType: 'Classic',
      creditLimit: 10000000,
      availableCredit: 2000000,
      currentBalance: 8000000,
      minimumPayment: 400000,
      dueDate: '2024-02-10',
      status: 'active',
      issueDate: '2023-10-10',
      expiryDate: '2028-10-10',
      interestRate: 3.75,
      annualFee: 150000,
      lastPayment: '2024-01-10',
      lastPaymentAmount: 1000000
    },
    {
      id: 'CC004',
      customerId: 'CUST004',
      customerName: 'Sarah Wilson',
      cardNumber: '4532-1111-2222-3333',
      cardType: 'Platinum',
      creditLimit: 75000000,
      availableCredit: 75000000,
      currentBalance: 0,
      minimumPayment: 0,
      dueDate: '2024-02-25',
      status: 'suspended',
      issueDate: '2023-05-25',
      expiryDate: '2028-05-25',
      interestRate: 2.95,
      annualFee: 500000,
      lastPayment: '2023-12-25',
      lastPaymentAmount: 5000000
    },
    {
      id: 'CC005',
      customerId: 'CUST005',
      customerName: 'David Brown',
      cardNumber: '4532-9999-8888-7777',
      cardType: 'Gold',
      creditLimit: 30000000,
      availableCredit: 0,
      currentBalance: 30000000,
      minimumPayment: 1500000,
      dueDate: '2024-02-05',
      status: 'overdue',
      issueDate: '2023-07-05',
      expiryDate: '2028-07-05',
      interestRate: 3.25,
      annualFee: 300000,
      lastPayment: '2023-12-05',
      lastPaymentAmount: 1000000
    }
  ]);

  const [filteredCards, setFilteredCards] = useState(creditCards);

  const handleSearch = (e) => {
    const term = e.target.value.toLowerCase();
    setSearchTerm(term);
    applyFilters(term, filterStatus, filterType);
  };

  const handleStatusFilter = (e) => {
    const status = e.target.value;
    setFilterStatus(status);
    applyFilters(searchTerm, status, filterType);
  };

  const handleTypeFilter = (e) => {
    const type = e.target.value;
    setFilterType(type);
    applyFilters(searchTerm, filterStatus, type);
  };

  const applyFilters = (search, status, type) => {
    let filtered = creditCards;
    
    if (search) {
      filtered = filtered.filter(card => 
        card.customerName.toLowerCase().includes(search) ||
        card.id.toLowerCase().includes(search) ||
        card.customerId.toLowerCase().includes(search) ||
        card.cardNumber.includes(search)
      );
    }
    
    if (status) {
      filtered = filtered.filter(card => card.status === status);
    }
    
    if (type) {
      filtered = filtered.filter(card => card.cardType.toLowerCase().includes(type.toLowerCase()));
    }
    
    setFilteredCards(filtered);
  };

  const getStatusBadge = (status) => {
    const statusConfig = {
      active: { class: 'status-active', text: 'Aktif', icon: '✅' },
      suspended: { class: 'status-suspended', text: 'Ditangguhkan', icon: '⏸️' },
      overdue: { class: 'status-overdue', text: 'Terlambat Bayar', icon: '⚠️' },
      blocked: { class: 'status-blocked', text: 'Diblokir', icon: '🚫' },
      expired: { class: 'status-expired', text: 'Kadaluarsa', icon: '📅' }
    };
    
    const config = statusConfig[status] || statusConfig.active;
    return (
      <span className={`status-badge ${config.class}`}>
        <span className="status-icon">{config.icon}</span>
        {config.text}
      </span>
    );
  };

  const formatCurrency = (amount) => {
    return new Intl.NumberFormat('id-ID', {
      style: 'currency',
      currency: 'IDR',
      minimumFractionDigits: 0
    }).format(amount);
  };

  const getCardTypeColor = (type) => {
    const colors = {
      'Platinum': 'purple',
      'Gold': 'gold',
      'Classic': 'blue',
      'Silver': 'gray',
      'Premium': 'green'
    };
    return colors[type] || 'gray';
  };

  const calculateUtilization = (balance, limit) => {
    if (limit === 0) return 0;
    return Math.round((balance / limit) * 100);
  };

  const getUtilizationStatus = (utilization) => {
    if (utilization >= 90) return { class: 'high', text: 'Tinggi' };
    if (utilization >= 70) return { class: 'medium', text: 'Sedang' };
    return { class: 'low', text: 'Rendah' };
  };

  const calculateDaysToDue = (dueDate) => {
    const today = new Date();
    const due = new Date(dueDate);
    const diffTime = due - today;
    const diffDays = Math.ceil(diffTime / (1000 * 60 * 60 * 24));
    return diffDays;
  };

  return (
    <div className="page-container">
      <div className="page-header">
        <h1>Manajemen Kartu Kredit</h1>
        <p>Kelola dan pantau semua kartu kredit nasabah</p>
      </div>

      <div className="controls-section">
        <div className="search-filters">
          <div className="search-box">
            <input
              type="text"
              placeholder="Cari nasabah, ID kartu, atau nomor kartu..."
              value={searchTerm}
              onChange={handleSearch}
              className="search-input"
            />
            <span className="search-icon">🔍</span>
          </div>
          
          <div className="filter-controls">
            <select value={filterStatus} onChange={handleStatusFilter} className="filter-select">
              <option value="">Semua Status</option>
              <option value="active">Aktif</option>
              <option value="suspended">Ditangguhkan</option>
              <option value="overdue">Terlambat Bayar</option>
              <option value="blocked">Diblokir</option>
              <option value="expired">Kadaluarsa</option>
            </select>
            
            <select value={filterType} onChange={handleTypeFilter} className="filter-select">
              <option value="">Semua Jenis</option>
              <option value="platinum">Platinum</option>
              <option value="gold">Gold</option>
              <option value="classic">Classic</option>
              <option value="silver">Silver</option>
              <option value="premium">Premium</option>
            </select>
            
            <button className="btn btn-primary">
              <span className="btn-icon">➕</span>
              Terbitkan Kartu
            </button>
          </div>
        </div>
      </div>

      <div className="stats-cards">
        <div className="stat-card">
          <div className="stat-icon">💳</div>
          <div className="stat-content">
            <h3>Total Kartu Aktif</h3>
            <p>{creditCards.filter(c => c.status === 'active').length}</p>
          </div>
        </div>
        <div className="stat-card">
          <div className="stat-icon">💰</div>
          <div className="stat-content">
            <h3>Total Limit Kredit</h3>
            <p>{formatCurrency(creditCards.reduce((sum, card) => sum + card.creditLimit, 0))}</p>
          </div>
        </div>
        <div className="stat-card">
          <div className="stat-icon">📊</div>
          <div className="stat-content">
            <h3>Total Outstanding</h3>
            <p>{formatCurrency(creditCards.reduce((sum, card) => sum + card.currentBalance, 0))}</p>
          </div>
        </div>
        <div className="stat-card">
          <div className="stat-icon">⚠️</div>
          <div className="stat-content">
            <h3>Terlambat Bayar</h3>
            <p>{creditCards.filter(c => c.status === 'overdue').length}</p>
          </div>
        </div>
      </div>

      <div className="table-section">
        <div className="table-header">
          <h3>Daftar Kartu Kredit ({filteredCards.length})</h3>
          <div className="table-actions">
            <button className="btn btn-outline">
              📊 Laporan Kartu Kredit
            </button>
            <button className="btn btn-outline">
              📧 Reminder Pembayaran
            </button>
          </div>
        </div>

        <div className="table-wrapper">
          <table className="data-table">
            <thead>
              <tr>
                <th>ID Kartu</th>
                <th>Nasabah</th>
                <th>No. Kartu</th>
                <th>Jenis</th>
                <th>Limit Kredit</th>
                <th>Saldo</th>
                <th>Kredit Tersedia</th>
                <th>Utilisasi</th>
                <th>Pembayaran Min</th>
                <th>Jatuh Tempo</th>
                <th>Status</th>
                <th>Aksi</th>
              </tr>
            </thead>
            <tbody>
              {filteredCards.map((card) => {
                const utilization = calculateUtilization(card.currentBalance, card.creditLimit);
                const utilizationStatus = getUtilizationStatus(utilization);
                const daysToDue = calculateDaysToDue(card.dueDate);
                
                return (
                  <tr key={card.id}>
                    <td className="card-id">{card.id}</td>
                    <td className="customer-info">
                      <div className="customer-cell">
                        <span className="name">{card.customerName}</span>
                        <span className="id">{card.customerId}</span>
                      </div>
                    </td>
                    <td className="card-number">
                      <span className="masked-number">
                        ****-****-****-{card.cardNumber.slice(-4)}
                      </span>
                    </td>
                    <td>
                      <span className={`type-badge ${getCardTypeColor(card.cardType)}`}>
                        {card.cardType}
                      </span>
                    </td>
                    <td className="limit">{formatCurrency(card.creditLimit)}</td>
                    <td className="balance">{formatCurrency(card.currentBalance)}</td>
                    <td className="available">{formatCurrency(card.availableCredit)}</td>
                    <td>
                      <div className="utilization-cell">
                        <div className="utilization-bar">
                          <div 
                            className={`utilization-fill ${utilizationStatus.class}`}
                            style={{ width: `${utilization}%` }}
                          ></div>
                        </div>
                        <span className={`utilization-text ${utilizationStatus.class}`}>
                          {utilization}%
                        </span>
                      </div>
                    </td>
                    <td className="payment">{formatCurrency(card.minimumPayment)}</td>
                    <td>
                      <div className="due-date-cell">
                        <span className="date">{card.dueDate}</span>
                        <span className={`due-status ${daysToDue <= 7 ? 'due-soon' : 'normal'}`}>
                          {daysToDue > 0 ? `${daysToDue} hari` : 'Terlambat'}
                        </span>
                      </div>
                    </td>
                    <td>{getStatusBadge(card.status)}</td>
                    <td>
                      <div className="action-buttons">
                        <button className="btn-icon" title="Lihat Detail">
                          👁️
                        </button>
                        <button className="btn-icon" title="Riwayat Transaksi">
                          📋
                        </button>
                        <button className="btn-icon" title="Edit">
                          ✏️
                        </button>
                        {card.status === 'active' && (
                          <button className="btn-icon" title="Blokir Kartu">
                            🚫
                          </button>
                        )}
                      </div>
                    </td>
                  </tr>
                );
              })}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  );
};

export default CreditCardsPage;
