import React, { useState } from 'react';
import './PageStyles.css';

const LoansPage = () => {
  const [searchTerm, setSearchTerm] = useState('');
  const [filterStatus, setFilterStatus] = useState('');
  const [filterType, setFilterType] = useState('');

  const [loans] = useState([
    {
      id: 'LOAN001',
      customerId: 'CUST001',
      customerName: 'John Doe',
      loanType: 'Personal',
      amount: 25000000,
      approvedAmount: 25000000,
      interestRate: 12.5,
      term: 24,
      monthlyPayment: 1180000,
      remainingBalance: 20000000,
      status: 'active',
      applicationDate: '2023-06-15',
      approvalDate: '2023-06-20',
      disbursementDate: '2023-06-25',
      maturityDate: '2025-06-25',
      purpose: 'Renovasi rumah',
      collateral: 'Sertifikat rumah'
    },
    {
      id: 'LOAN002',
      customerId: 'CUST002',
      customerName: 'Jane Smith',
      loanType: 'KPR',
      amount: 500000000,
      approvedAmount: 500000000,
      interestRate: 8.5,
      term: 120,
      monthlyPayment: 6200000,
      remainingBalance: 450000000,
      status: 'active',
      applicationDate: '2023-03-10',
      approvalDate: '2023-03-15',
      disbursementDate: '2023-03-20',
      maturityDate: '2033-03-20',
      purpose: 'Pembelian rumah',
      collateral: 'Sertifikat rumah'
    },
    {
      id: 'LOAN003',
      customerId: 'CUST003',
      customerName: 'Mike Johnson',
      loanType: 'KKB',
      amount: 150000000,
      approvedAmount: 150000000,
      interestRate: 10.0,
      term: 36,
      monthlyPayment: 4840000,
      remainingBalance: 120000000,
      status: 'active',
      applicationDate: '2023-08-05',
      approvalDate: '2023-08-10',
      disbursementDate: '2023-08-15',
      maturityDate: '2026-08-15',
      purpose: 'Pembelian mobil',
      collateral: 'BPKB mobil'
    },
    {
      id: 'LOAN004',
      customerId: 'CUST004',
      customerName: 'Sarah Wilson',
      loanType: 'Business',
      amount: 100000000,
      approvedAmount: 80000000,
      interestRate: 15.0,
      term: 48,
      monthlyPayment: 2230000,
      remainingBalance: 80000000,
      status: 'pending',
      applicationDate: '2024-01-10',
      approvalDate: '',
      disbursementDate: '',
      maturityDate: '',
      purpose: 'Modal usaha',
      collateral: 'Sertifikat tanah'
    },
    {
      id: 'LOAN005',
      customerId: 'CUST005',
      customerName: 'David Brown',
      loanType: 'Personal',
      amount: 50000000,
      approvedAmount: 0,
      interestRate: 0,
      term: 0,
      monthlyPayment: 0,
      remainingBalance: 0,
      status: 'rejected',
      applicationDate: '2023-12-01',
      approvalDate: '2023-12-05',
      disbursementDate: '',
      maturityDate: '',
      purpose: 'Konsolidasi utang',
      collateral: 'Tidak ada'
    }
  ]);

  const [filteredLoans, setFilteredLoans] = useState(loans);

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
    let filtered = loans;
    
    if (search) {
      filtered = filtered.filter(loan => 
        loan.customerName.toLowerCase().includes(search) ||
        loan.id.toLowerCase().includes(search) ||
        loan.customerId.toLowerCase().includes(search) ||
        loan.purpose.toLowerCase().includes(search)
      );
    }
    
    if (status) {
      filtered = filtered.filter(loan => loan.status === status);
    }
    
    if (type) {
      filtered = filtered.filter(loan => loan.loanType.toLowerCase().includes(type.toLowerCase()));
    }
    
    setFilteredLoans(filtered);
  };

  const getStatusBadge = (status) => {
    const statusConfig = {
      active: { class: 'status-active', text: 'Aktif', icon: '✅' },
      pending: { class: 'status-pending', text: 'Menunggu', icon: '⏳' },
      approved: { class: 'status-approved', text: 'Disetujui', icon: '✅' },
      rejected: { class: 'status-rejected', text: 'Ditolak', icon: '❌' },
      completed: { class: 'status-completed', text: 'Lunas', icon: '🎉' }
    };
    
    const config = statusConfig[status] || statusConfig.pending;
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

  const getLoanTypeColor = (type) => {
    const colors = {
      'Personal': 'blue',
      'KPR': 'green',
      'KKB': 'orange',
      'Business': 'purple',
      'Education': 'teal'
    };
    return colors[type] || 'gray';
  };

  const calculateProgress = (remaining, total) => {
    if (total === 0) return 0;
    return Math.round(((total - remaining) / total) * 100);
  };

  return (
    <div className="page-container">
      <div className="page-header">
        <h1>Manajemen Pinjaman</h1>
        <p>Kelola dan pantau semua pinjaman nasabah</p>
      </div>

      <div className="controls-section">
        <div className="search-filters">
          <div className="search-box">
            <input
              type="text"
              placeholder="Cari nasabah, ID pinjaman, atau tujuan..."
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
              <option value="pending">Menunggu</option>
              <option value="approved">Disetujui</option>
              <option value="rejected">Ditolak</option>
              <option value="completed">Lunas</option>
            </select>
            
            <select value={filterType} onChange={handleTypeFilter} className="filter-select">
              <option value="">Semua Jenis</option>
              <option value="personal">Personal</option>
              <option value="kpr">KPR</option>
              <option value="kkb">KKB</option>
              <option value="business">Bisnis</option>
              <option value="education">Pendidikan</option>
            </select>
            
            <button className="btn btn-primary">
              <span className="btn-icon">➕</span>
              Ajukan Pinjaman
            </button>
          </div>
        </div>
      </div>

      <div className="stats-cards">
        <div className="stat-card">
          <div className="stat-icon">💰</div>
          <div className="stat-content">
            <h3>Total Pinjaman Aktif</h3>
            <p>{formatCurrency(loans.filter(l => l.status === 'active').reduce((sum, loan) => sum + loan.remainingBalance, 0))}</p>
          </div>
        </div>
        <div className="stat-card">
          <div className="stat-icon">📊</div>
          <div className="stat-content">
            <h3>Jumlah Pinjaman</h3>
            <p>{loans.filter(l => l.status === 'active').length}</p>
          </div>
        </div>
        <div className="stat-card">
          <div className="stat-icon">⏳</div>
          <div className="stat-content">
            <h3>Menunggu Persetujuan</h3>
            <p>{loans.filter(l => l.status === 'pending').length}</p>
          </div>
        </div>
        <div className="stat-card">
          <div className="stat-icon">📈</div>
          <div className="stat-content">
            <h3>Rata-rata Bunga</h3>
            <p>{loans.filter(l => l.status === 'active').reduce((sum, loan) => sum + loan.interestRate, 0) / loans.filter(l => l.status === 'active').length || 0}%</p>
          </div>
        </div>
      </div>

      <div className="table-section">
        <div className="table-header">
          <h3>Daftar Pinjaman ({filteredLoans.length})</h3>
          <div className="table-actions">
            <button className="btn btn-outline">
              📊 Laporan Pinjaman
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
                <th>ID Pinjaman</th>
                <th>Nasabah</th>
                <th>Jenis</th>
                <th>Jumlah</th>
                <th>Bunga</th>
                <th>Jangka Waktu</th>
                <th>Angsuran/Bulan</th>
                <th>Sisa Pokok</th>
                <th>Progress</th>
                <th>Status</th>
                <th>Aksi</th>
              </tr>
            </thead>
            <tbody>
              {filteredLoans.map((loan) => (
                <tr key={loan.id}>
                  <td className="loan-id">{loan.id}</td>
                  <td className="customer-info">
                    <div className="customer-cell">
                      <span className="name">{loan.customerName}</span>
                      <span className="id">{loan.customerId}</span>
                    </div>
                  </td>
                  <td>
                    <span className={`type-badge ${getLoanTypeColor(loan.loanType)}`}>
                      {loan.loanType}
                    </span>
                  </td>
                  <td className="amount">{formatCurrency(loan.amount)}</td>
                  <td className="rate">{loan.interestRate}%</td>
                  <td className="term">{loan.term} bulan</td>
                  <td className="payment">{formatCurrency(loan.monthlyPayment)}</td>
                  <td className="remaining">{formatCurrency(loan.remainingBalance)}</td>
                  <td>
                    <div className="progress-cell">
                      <div className="progress-bar">
                        <div 
                          className="progress-fill" 
                          style={{ width: `${calculateProgress(loan.remainingBalance, loan.approvedAmount)}%` }}
                        ></div>
                      </div>
                      <span className="progress-text">
                        {calculateProgress(loan.remainingBalance, loan.approvedAmount)}%
                      </span>
                    </div>
                  </td>
                  <td>{getStatusBadge(loan.status)}</td>
                  <td>
                    <div className="action-buttons">
                      <button className="btn-icon" title="Lihat Detail">
                        👁️
                      </button>
                      <button className="btn-icon" title="Riwayat Pembayaran">
                        📋
                      </button>
                      <button className="btn-icon" title="Edit">
                        ✏️
                      </button>
                      {loan.status === 'pending' && (
                        <button className="btn-icon" title="Proses Persetujuan">
                          ✅
                        </button>
                      )}
                    </div>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  );
};

export default LoansPage;
