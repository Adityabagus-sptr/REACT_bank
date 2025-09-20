import React, { useState } from 'react';
import './PageStyles.css';

const TransactionsPage = () => {
  const [filters, setFilters] = useState({
    dateFrom: '',
    dateTo: '',
    type: '',
    status: '',
    amount: ''
  });

  const [transactions] = useState([
    {
      id: 'TXN001',
      date: '2024-01-15',
      time: '14:30:25',
      type: 'Transfer',
      from: 'John Doe (1234567890)',
      to: 'Jane Smith (0987654321)',
      amount: 2500000,
      status: 'completed',
      description: 'Transfer untuk pembayaran sewa',
      reference: 'REF001'
    },
    {
      id: 'TXN002',
      date: '2024-01-15',
      time: '12:15:10',
      type: 'Deposit',
      from: 'ATM Center',
      to: 'Mike Johnson (1122334455)',
      amount: 5000000,
      status: 'completed',
      description: 'Setoran tunai',
      reference: 'REF002'
    },
    {
      id: 'TXN003',
      date: '2024-01-15',
      time: '10:45:30',
      type: 'Withdrawal',
      from: 'Sarah Wilson (5566778899)',
      to: 'ATM Branch',
      amount: 1200000,
      status: 'pending',
      description: 'Penarikan tunai',
      reference: 'REF003'
    },
    {
      id: 'TXN004',
      date: '2024-01-15',
      time: '09:20:15',
      type: 'Payment',
      from: 'David Brown (9988776655)',
      to: 'Electric Company',
      amount: 850000,
      status: 'completed',
      description: 'Pembayaran tagihan listrik',
      reference: 'REF004'
    },
    {
      id: 'TXN005',
      date: '2024-01-15',
      time: '08:10:45',
      type: 'Transfer',
      from: 'Lisa Davis (4433221100)',
      to: 'Robert Miller (7788990011)',
      amount: 3750000,
      status: 'failed',
      description: 'Transfer gagal - saldo tidak mencukupi',
      reference: 'REF005'
    }
  ]);

  const [filteredTransactions, setFilteredTransactions] = useState(transactions);

  const handleFilterChange = (e) => {
    const { name, value } = e.target;
    setFilters(prev => ({
      ...prev,
      [name]: value
    }));
  };

  const applyFilters = () => {
    let filtered = transactions;

    if (filters.dateFrom) {
      filtered = filtered.filter(t => t.date >= filters.dateFrom);
    }
    if (filters.dateTo) {
      filtered = filtered.filter(t => t.date <= filters.dateTo);
    }
    if (filters.type) {
      filtered = filtered.filter(t => t.type.toLowerCase().includes(filters.type.toLowerCase()));
    }
    if (filters.status) {
      filtered = filtered.filter(t => t.status === filters.status);
    }
    if (filters.amount) {
      filtered = filtered.filter(t => t.amount >= parseInt(filters.amount));
    }

    setFilteredTransactions(filtered);
  };

  const clearFilters = () => {
    setFilters({
      dateFrom: '',
      dateTo: '',
      type: '',
      status: '',
      amount: ''
    });
    setFilteredTransactions(transactions);
  };

  const getStatusBadge = (status) => {
    const statusConfig = {
      completed: { class: 'status-completed', text: 'Selesai', icon: '✅' },
      pending: { class: 'status-pending', text: 'Menunggu', icon: '⏳' },
      failed: { class: 'status-failed', text: 'Gagal', icon: '❌' }
    };
    
    const config = statusConfig[status] || statusConfig.completed;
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

  return (
    <div className="page-container">
      <div className="page-header">
        <h1>Manajemen Transaksi</h1>
        <p>Kelola dan pantau semua transaksi bank</p>
      </div>

      <div className="filters-section">
        <div className="filters-grid">
          <div className="filter-group">
            <label>Tanggal Mulai</label>
            <input
              type="date"
              name="dateFrom"
              value={filters.dateFrom}
              onChange={handleFilterChange}
            />
          </div>
          <div className="filter-group">
            <label>Tanggal Akhir</label>
            <input
              type="date"
              name="dateTo"
              value={filters.dateTo}
              onChange={handleFilterChange}
            />
          </div>
          <div className="filter-group">
            <label>Tipe Transaksi</label>
            <select name="type" value={filters.type} onChange={handleFilterChange}>
              <option value="">Semua Tipe</option>
              <option value="transfer">Transfer</option>
              <option value="deposit">Deposit</option>
              <option value="withdrawal">Penarikan</option>
              <option value="payment">Pembayaran</option>
            </select>
          </div>
          <div className="filter-group">
            <label>Status</label>
            <select name="status" value={filters.status} onChange={handleFilterChange}>
              <option value="">Semua Status</option>
              <option value="completed">Selesai</option>
              <option value="pending">Menunggu</option>
              <option value="failed">Gagal</option>
            </select>
          </div>
          <div className="filter-group">
            <label>Jumlah Minimum</label>
            <input
              type="number"
              name="amount"
              value={filters.amount}
              onChange={handleFilterChange}
              placeholder="0"
            />
          </div>
        </div>
        <div className="filter-actions">
          <button onClick={applyFilters} className="btn btn-primary">
            Terapkan Filter
          </button>
          <button onClick={clearFilters} className="btn btn-secondary">
            Reset Filter
          </button>
        </div>
      </div>

      <div className="table-section">
        <div className="table-header">
          <h3>Daftar Transaksi ({filteredTransactions.length})</h3>
          <div className="table-actions">
            <button className="btn btn-outline">
              📊 Export Excel
            </button>
            <button className="btn btn-outline">
              📄 Export PDF
            </button>
          </div>
        </div>

        <div className="table-wrapper">
          <table className="data-table">
            <thead>
              <tr>
                <th>ID Transaksi</th>
                <th>Tanggal & Waktu</th>
                <th>Tipe</th>
                <th>Dari</th>
                <th>Ke</th>
                <th>Jumlah</th>
                <th>Status</th>
                <th>Deskripsi</th>
                <th>Aksi</th>
              </tr>
            </thead>
            <tbody>
              {filteredTransactions.map((transaction) => (
                <tr key={transaction.id}>
                  <td className="transaction-id">{transaction.id}</td>
                  <td>
                    <div className="datetime-cell">
                      <span className="date">{transaction.date}</span>
                      <span className="time">{transaction.time}</span>
                    </div>
                  </td>
                  <td>
                    <span className={`type-badge ${transaction.type.toLowerCase()}`}>
                      {transaction.type}
                    </span>
                  </td>
                  <td className="account-info">{transaction.from}</td>
                  <td className="account-info">{transaction.to}</td>
                  <td className="amount">{formatCurrency(transaction.amount)}</td>
                  <td>{getStatusBadge(transaction.status)}</td>
                  <td className="description">{transaction.description}</td>
                  <td>
                    <div className="action-buttons">
                      <button className="btn-icon" title="Lihat Detail">
                        👁️
                      </button>
                      <button className="btn-icon" title="Download Receipt">
                        📄
                      </button>
                      {transaction.status === 'pending' && (
                        <button className="btn-icon" title="Batalkan">
                          ❌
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

export default TransactionsPage;
