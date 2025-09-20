import React, { useState } from 'react';
import './PageStyles.css';

const DepositsPage = () => {
  const [searchTerm, setSearchTerm] = useState('');
  const [filterStatus, setFilterStatus] = useState('');
  const [filterType, setFilterType] = useState('');

  const [deposits] = useState([
    {
      id: 'DEP001',
      customerId: 'CUST001',
      customerName: 'John Doe',
      accountNumber: '1234567890',
      depositType: 'Tabungan Berjangka',
      amount: 10000000,
      interestRate: 5.5,
      term: 12,
      maturityDate: '2024-12-15',
      status: 'active',
      openDate: '2023-12-15',
      interestEarned: 550000,
      totalAtMaturity: 10550000,
      autoRenewal: true
    },
    {
      id: 'DEP002',
      customerId: 'CUST002',
      customerName: 'Jane Smith',
      accountNumber: '0987654321',
      depositType: 'Deposito Berjangka',
      amount: 25000000,
      interestRate: 6.0,
      term: 24,
      maturityDate: '2025-01-20',
      status: 'active',
      openDate: '2023-01-20',
      interestEarned: 1500000,
      totalAtMaturity: 26500000,
      autoRenewal: false
    },
    {
      id: 'DEP003',
      customerId: 'CUST003',
      customerName: 'Mike Johnson',
      accountNumber: '1122334455',
      depositType: 'Deposito Fleksibel',
      amount: 5000000,
      interestRate: 4.0,
      term: 6,
      maturityDate: '2024-07-10',
      status: 'active',
      openDate: '2024-01-10',
      interestEarned: 100000,
      totalAtMaturity: 5100000,
      autoRenewal: true
    },
    {
      id: 'DEP004',
      customerId: 'CUST004',
      customerName: 'Sarah Wilson',
      accountNumber: '5566778899',
      depositType: 'Tabungan Berjangka',
      amount: 15000000,
      interestRate: 5.8,
      term: 18,
      maturityDate: '2025-07-05',
      status: 'matured',
      openDate: '2023-07-05',
      interestEarned: 1305000,
      totalAtMaturity: 16305000,
      autoRenewal: false
    },
    {
      id: 'DEP005',
      customerId: 'CUST005',
      customerName: 'David Brown',
      accountNumber: '9988776655',
      depositType: 'Deposito Berjangka',
      amount: 30000000,
      interestRate: 6.5,
      term: 36,
      maturityDate: '2026-12-01',
      status: 'active',
      openDate: '2023-12-01',
      interestEarned: 1950000,
      totalAtMaturity: 31950000,
      autoRenewal: true
    }
  ]);

  const [filteredDeposits, setFilteredDeposits] = useState(deposits);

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
    let filtered = deposits;
    
    if (search) {
      filtered = filtered.filter(deposit => 
        deposit.customerName.toLowerCase().includes(search) ||
        deposit.id.toLowerCase().includes(search) ||
        deposit.customerId.toLowerCase().includes(search) ||
        deposit.accountNumber.includes(search)
      );
    }
    
    if (status) {
      filtered = filtered.filter(deposit => deposit.status === status);
    }
    
    if (type) {
      filtered = filtered.filter(deposit => deposit.depositType.toLowerCase().includes(type.toLowerCase()));
    }
    
    setFilteredDeposits(filtered);
  };

  const getStatusBadge = (status) => {
    const statusConfig = {
      active: { class: 'status-active', text: 'Aktif', icon: '✅' },
      matured: { class: 'status-matured', text: 'Jatuh Tempo', icon: '🎉' },
      closed: { class: 'status-closed', text: 'Ditutup', icon: '🔒' },
      suspended: { class: 'status-suspended', text: 'Ditangguhkan', icon: '⏸️' }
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

  const getDepositTypeColor = (type) => {
    const colors = {
      'Tabungan Berjangka': 'blue',
      'Deposito Berjangka': 'green',
      'Deposito Fleksibel': 'orange',
      'Deposito Syariah': 'purple'
    };
    return colors[type] || 'gray';
  };

  const calculateDaysToMaturity = (maturityDate) => {
    const today = new Date();
    const maturity = new Date(maturityDate);
    const diffTime = maturity - today;
    const diffDays = Math.ceil(diffTime / (1000 * 60 * 60 * 24));
    return diffDays;
  };

  const getMaturityStatus = (maturityDate, status) => {
    if (status !== 'active') return '';
    
    const days = calculateDaysToMaturity(maturityDate);
    if (days < 0) return { class: 'overdue', text: 'Terlambat' };
    if (days <= 7) return { class: 'due-soon', text: `${days} hari lagi` };
    if (days <= 30) return { class: 'due-month', text: `${days} hari lagi` };
    return { class: 'normal', text: `${days} hari lagi` };
  };

  return (
    <div className="page-container">
      <div className="page-header">
        <h1>Manajemen Deposito</h1>
        <p>Kelola dan pantau semua produk deposito nasabah</p>
      </div>

      <div className="controls-section">
        <div className="search-filters">
          <div className="search-box">
            <input
              type="text"
              placeholder="Cari nasabah, ID deposito, atau nomor rekening..."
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
              <option value="matured">Jatuh Tempo</option>
              <option value="closed">Ditutup</option>
              <option value="suspended">Ditangguhkan</option>
            </select>
            
            <select value={filterType} onChange={handleTypeFilter} className="filter-select">
              <option value="">Semua Jenis</option>
              <option value="tabungan">Tabungan Berjangka</option>
              <option value="deposito">Deposito Berjangka</option>
              <option value="fleksibel">Deposito Fleksibel</option>
              <option value="syariah">Deposito Syariah</option>
            </select>
            
            <button className="btn btn-primary">
              <span className="btn-icon">➕</span>
              Buat Deposito
            </button>
          </div>
        </div>
      </div>

      <div className="stats-cards">
        <div className="stat-card">
          <div className="stat-icon">💰</div>
          <div className="stat-content">
            <h3>Total Deposito Aktif</h3>
            <p>{formatCurrency(deposits.filter(d => d.status === 'active').reduce((sum, dep) => sum + dep.amount, 0))}</p>
          </div>
        </div>
        <div className="stat-card">
          <div className="stat-icon">📊</div>
          <div className="stat-content">
            <h3>Jumlah Deposito</h3>
            <p>{deposits.filter(d => d.status === 'active').length}</p>
          </div>
        </div>
        <div className="stat-card">
          <div className="stat-icon">🎉</div>
          <div className="stat-content">
            <h3>Jatuh Tempo Bulan Ini</h3>
            <p>{deposits.filter(d => {
              const days = calculateDaysToMaturity(d.maturityDate);
              return days >= 0 && days <= 30;
            }).length}</p>
          </div>
        </div>
        <div className="stat-card">
          <div className="stat-icon">📈</div>
          <div className="stat-content">
            <h3>Rata-rata Bunga</h3>
            <p>{deposits.filter(d => d.status === 'active').reduce((sum, dep) => sum + dep.interestRate, 0) / deposits.filter(d => d.status === 'active').length || 0}%</p>
          </div>
        </div>
      </div>

      <div className="table-section">
        <div className="table-header">
          <h3>Daftar Deposito ({filteredDeposits.length})</h3>
          <div className="table-actions">
            <button className="btn btn-outline">
              📊 Laporan Deposito
            </button>
            <button className="btn btn-outline">
              📧 Notifikasi Jatuh Tempo
            </button>
          </div>
        </div>

        <div className="table-wrapper">
          <table className="data-table">
            <thead>
              <tr>
                <th>ID Deposito</th>
                <th>Nasabah</th>
                <th>No. Rekening</th>
                <th>Jenis</th>
                <th>Jumlah</th>
                <th>Bunga</th>
                <th>Jangka Waktu</th>
                <th>Jatuh Tempo</th>
                <th>Bunga Diperoleh</th>
                <th>Total Jatuh Tempo</th>
                <th>Status</th>
                <th>Aksi</th>
              </tr>
            </thead>
            <tbody>
              {filteredDeposits.map((deposit) => {
                const maturityStatus = getMaturityStatus(deposit.maturityDate, deposit.status);
                return (
                  <tr key={deposit.id}>
                    <td className="deposit-id">{deposit.id}</td>
                    <td className="customer-info">
                      <div className="customer-cell">
                        <span className="name">{deposit.customerName}</span>
                        <span className="id">{deposit.customerId}</span>
                      </div>
                    </td>
                    <td className="account-number">{deposit.accountNumber}</td>
                    <td>
                      <span className={`type-badge ${getDepositTypeColor(deposit.depositType)}`}>
                        {deposit.depositType}
                      </span>
                    </td>
                    <td className="amount">{formatCurrency(deposit.amount)}</td>
                    <td className="rate">{deposit.interestRate}%</td>
                    <td className="term">{deposit.term} bulan</td>
                    <td>
                      <div className="maturity-cell">
                        <span className="date">{deposit.maturityDate}</span>
                        {maturityStatus && (
                          <span className={`maturity-status ${maturityStatus.class}`}>
                            {maturityStatus.text}
                          </span>
                        )}
                      </div>
                    </td>
                    <td className="interest">{formatCurrency(deposit.interestEarned)}</td>
                    <td className="total">{formatCurrency(deposit.totalAtMaturity)}</td>
                    <td>{getStatusBadge(deposit.status)}</td>
                    <td>
                      <div className="action-buttons">
                        <button className="btn-icon" title="Lihat Detail">
                          👁️
                        </button>
                        <button className="btn-icon" title="Riwayat Bunga">
                          📋
                        </button>
                        <button className="btn-icon" title="Edit">
                          ✏️
                        </button>
                        {deposit.status === 'matured' && (
                          <button className="btn-icon" title="Proses Pencairan">
                            💰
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

export default DepositsPage;
