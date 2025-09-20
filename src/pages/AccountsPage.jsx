import React, { useState } from 'react';
import './PageStyles.css';

const AccountsPage = () => {
  const [searchTerm, setSearchTerm] = useState('');
  const [filterStatus, setFilterStatus] = useState('');
  const [showAddModal, setShowAddModal] = useState(false);

  const [accounts] = useState([
    {
      id: 'ACC001',
      customerId: 'CUST001',
      customerName: 'John Doe',
      accountNumber: '1234567890',
      accountType: 'Tabungan',
      balance: 15000000,
      status: 'active',
      openDate: '2023-01-15',
      lastActivity: '2024-01-15',
      email: 'john.doe@email.com',
      phone: '08123456789'
    },
    {
      id: 'ACC002',
      customerId: 'CUST002',
      customerName: 'Jane Smith',
      accountNumber: '0987654321',
      accountType: 'Giro',
      balance: 25000000,
      status: 'active',
      openDate: '2023-03-20',
      lastActivity: '2024-01-14',
      email: 'jane.smith@email.com',
      phone: '08987654321'
    },
    {
      id: 'ACC003',
      customerId: 'CUST003',
      customerName: 'Mike Johnson',
      accountNumber: '1122334455',
      accountType: 'Tabungan',
      balance: 8500000,
      status: 'suspended',
      openDate: '2023-05-10',
      lastActivity: '2024-01-10',
      email: 'mike.johnson@email.com',
      phone: '08112233445'
    },
    {
      id: 'ACC004',
      customerId: 'CUST004',
      customerName: 'Sarah Wilson',
      accountNumber: '5566778899',
      accountType: 'Bisnis',
      balance: 50000000,
      status: 'active',
      openDate: '2023-02-28',
      lastActivity: '2024-01-15',
      email: 'sarah.wilson@email.com',
      phone: '08556677889'
    },
    {
      id: 'ACC005',
      customerId: 'CUST005',
      customerName: 'David Brown',
      accountNumber: '9988776655',
      accountType: 'Tabungan',
      balance: 3200000,
      status: 'inactive',
      openDate: '2023-07-15',
      lastActivity: '2023-12-20',
      email: 'david.brown@email.com',
      phone: '08998877665'
    }
  ]);

  const [filteredAccounts, setFilteredAccounts] = useState(accounts);

  const handleSearch = (e) => {
    const term = e.target.value.toLowerCase();
    setSearchTerm(term);
    
    let filtered = accounts;
    
    if (term) {
      filtered = filtered.filter(account => 
        account.customerName.toLowerCase().includes(term) ||
        account.accountNumber.includes(term) ||
        account.customerId.toLowerCase().includes(term) ||
        account.email.toLowerCase().includes(term)
      );
    }
    
    if (filterStatus) {
      filtered = filtered.filter(account => account.status === filterStatus);
    }
    
    setFilteredAccounts(filtered);
  };

  const handleStatusFilter = (e) => {
    const status = e.target.value;
    setFilterStatus(status);
    
    let filtered = accounts;
    
    if (searchTerm) {
      filtered = filtered.filter(account => 
        account.customerName.toLowerCase().includes(searchTerm) ||
        account.accountNumber.includes(searchTerm) ||
        account.customerId.toLowerCase().includes(searchTerm) ||
        account.email.toLowerCase().includes(searchTerm)
      );
    }
    
    if (status) {
      filtered = filtered.filter(account => account.status === status);
    }
    
    setFilteredAccounts(filtered);
  };

  const getStatusBadge = (status) => {
    const statusConfig = {
      active: { class: 'status-active', text: 'Aktif', icon: '✅' },
      suspended: { class: 'status-suspended', text: 'Ditangguhkan', icon: '⏸️' },
      inactive: { class: 'status-inactive', text: 'Tidak Aktif', icon: '❌' }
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

  const getAccountTypeColor = (type) => {
    const colors = {
      'Tabungan': 'blue',
      'Giro': 'green',
      'Bisnis': 'purple',
      'Deposito': 'orange'
    };
    return colors[type] || 'gray';
  };

  return (
    <div className="page-container">
      <div className="page-header">
        <h1>Manajemen Akun Nasabah</h1>
        <p>Kelola data dan informasi akun nasabah bank</p>
      </div>

      <div className="controls-section">
        <div className="search-filters">
          <div className="search-box">
            <input
              type="text"
              placeholder="Cari nasabah, nomor rekening, atau email..."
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
              <option value="inactive">Tidak Aktif</option>
            </select>
            
            <button 
              onClick={() => setShowAddModal(true)}
              className="btn btn-primary"
            >
              <span className="btn-icon">➕</span>
              Tambah Nasabah
            </button>
          </div>
        </div>
      </div>

      <div className="stats-cards">
        <div className="stat-card">
          <div className="stat-icon">👥</div>
          <div className="stat-content">
            <h3>Total Nasabah</h3>
            <p>{accounts.length}</p>
          </div>
        </div>
        <div className="stat-card">
          <div className="stat-icon">✅</div>
          <div className="stat-content">
            <h3>Akun Aktif</h3>
            <p>{accounts.filter(a => a.status === 'active').length}</p>
          </div>
        </div>
        <div className="stat-card">
          <div className="stat-icon">💰</div>
          <div className="stat-content">
            <h3>Total Saldo</h3>
            <p>{formatCurrency(accounts.reduce((sum, acc) => sum + acc.balance, 0))}</p>
          </div>
        </div>
        <div className="stat-card">
          <div className="stat-icon">📊</div>
          <div className="stat-content">
            <h3>Rata-rata Saldo</h3>
            <p>{formatCurrency(accounts.reduce((sum, acc) => sum + acc.balance, 0) / accounts.length)}</p>
          </div>
        </div>
      </div>

      <div className="table-section">
        <div className="table-header">
          <h3>Daftar Akun Nasabah ({filteredAccounts.length})</h3>
          <div className="table-actions">
            <button className="btn btn-outline">
              📊 Export Data
            </button>
            <button className="btn btn-outline">
              📧 Kirim Notifikasi
            </button>
          </div>
        </div>

        <div className="table-wrapper">
          <table className="data-table">
            <thead>
              <tr>
                <th>ID Nasabah</th>
                <th>Nama</th>
                <th>No. Rekening</th>
                <th>Jenis Akun</th>
                <th>Saldo</th>
                <th>Status</th>
                <th>Tanggal Buka</th>
                <th>Aktivitas Terakhir</th>
                <th>Kontak</th>
                <th>Aksi</th>
              </tr>
            </thead>
            <tbody>
              {filteredAccounts.map((account) => (
                <tr key={account.id}>
                  <td className="customer-id">{account.customerId}</td>
                  <td className="customer-name">
                    <div className="name-cell">
                      <span className="name">{account.customerName}</span>
                    </div>
                  </td>
                  <td className="account-number">{account.accountNumber}</td>
                  <td>
                    <span className={`type-badge ${getAccountTypeColor(account.accountType)}`}>
                      {account.accountType}
                    </span>
                  </td>
                  <td className="balance">{formatCurrency(account.balance)}</td>
                  <td>{getStatusBadge(account.status)}</td>
                  <td className="date">{account.openDate}</td>
                  <td className="date">{account.lastActivity}</td>
                  <td className="contact-info">
                    <div className="contact-cell">
                      <span className="email">{account.email}</span>
                      <span className="phone">{account.phone}</span>
                    </div>
                  </td>
                  <td>
                    <div className="action-buttons">
                      <button className="btn-icon" title="Lihat Detail">
                        👁️
                      </button>
                      <button className="btn-icon" title="Edit">
                        ✏️
                      </button>
                      <button className="btn-icon" title="Riwayat Transaksi">
                        📋
                      </button>
                      <button className="btn-icon" title="Kirim Pesan">
                        💬
                      </button>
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

export default AccountsPage;
