import React, { useState } from 'react';
import './PageStyles.css';

const ReportsPage = () => {
  const [selectedReport, setSelectedReport] = useState('financial');
  const [dateRange, setDateRange] = useState({
    from: '2024-01-01',
    to: '2024-01-31'
  });

  const reportTypes = [
    {
      id: 'financial',
      name: 'Laporan Keuangan',
      icon: '💰',
      description: 'Ringkasan keuangan bank'
    },
    {
      id: 'transactions',
      name: 'Laporan Transaksi',
      icon: '💳',
      description: 'Detail semua transaksi'
    },
    {
      id: 'loans',
      name: 'Laporan Pinjaman',
      icon: '📊',
      description: 'Status dan performa pinjaman'
    },
    {
      id: 'deposits',
      name: 'Laporan Deposito',
      icon: '🏦',
      description: 'Produk deposito dan bunga'
    },
    {
      id: 'customers',
      name: 'Laporan Nasabah',
      icon: '👥',
      description: 'Data dan aktivitas nasabah'
    },
    {
      id: 'credit-cards',
      name: 'Laporan Kartu Kredit',
      icon: '💳',
      description: 'Kartu kredit dan pembayaran'
    }
  ];

  const financialData = {
    totalAssets: 2500000000000,
    totalLiabilities: 2000000000000,
    totalEquity: 500000000000,
    netIncome: 75000000000,
    operatingExpenses: 25000000000,
    interestIncome: 120000000000,
    interestExpense: 45000000000
  };

  const transactionData = {
    totalTransactions: 15420,
    totalVolume: 450000000000,
    averageTransaction: 29180000,
    successRate: 98.5,
    failedTransactions: 231
  };

  const loanData = {
    totalLoans: 1250,
    totalOutstanding: 850000000000,
    averageLoanSize: 680000000,
    defaultRate: 2.3,
    recoveryRate: 85.7
  };

  const formatCurrency = (amount) => {
    return new Intl.NumberFormat('id-ID', {
      style: 'currency',
      currency: 'IDR',
      minimumFractionDigits: 0,
      maximumFractionDigits: 0
    }).format(amount);
  };

  const formatNumber = (num) => {
    return new Intl.NumberFormat('id-ID').format(num);
  };

  const renderFinancialReport = () => (
    <div className="report-content">
      <div className="report-header">
        <h3>Laporan Keuangan Bank</h3>
        <p>Periode: {dateRange.from} s/d {dateRange.to}</p>
      </div>

      <div className="financial-summary">
        <div className="summary-section">
          <h4>Aset</h4>
          <div className="summary-item">
            <span>Total Aset</span>
            <span className="amount">{formatCurrency(financialData.totalAssets)}</span>
          </div>
        </div>

        <div className="summary-section">
          <h4>Kewajiban</h4>
          <div className="summary-item">
            <span>Total Kewajiban</span>
            <span className="amount">{formatCurrency(financialData.totalLiabilities)}</span>
          </div>
        </div>

        <div className="summary-section">
          <h4>Ekuitas</h4>
          <div className="summary-item">
            <span>Total Ekuitas</span>
            <span className="amount positive">{formatCurrency(financialData.totalEquity)}</span>
          </div>
        </div>
      </div>

      <div className="income-statement">
        <h4>Laporan Laba Rugi</h4>
        <div className="statement-grid">
          <div className="statement-item">
            <span>Pendapatan Bunga</span>
            <span className="amount positive">{formatCurrency(financialData.interestIncome)}</span>
          </div>
          <div className="statement-item">
            <span>Beban Bunga</span>
            <span className="amount negative">{formatCurrency(financialData.interestExpense)}</span>
          </div>
          <div className="statement-item">
            <span>Beban Operasional</span>
            <span className="amount negative">{formatCurrency(financialData.operatingExpenses)}</span>
          </div>
          <div className="statement-item total">
            <span>Laba Bersih</span>
            <span className="amount positive">{formatCurrency(financialData.netIncome)}</span>
          </div>
        </div>
      </div>
    </div>
  );

  const renderTransactionReport = () => (
    <div className="report-content">
      <div className="report-header">
        <h3>Laporan Transaksi</h3>
        <p>Periode: {dateRange.from} s/d {dateRange.to}</p>
      </div>

      <div className="transaction-stats">
        <div className="stat-item">
          <div className="stat-icon">📊</div>
          <div className="stat-info">
            <h4>Total Transaksi</h4>
            <p>{formatNumber(transactionData.totalTransactions)}</p>
          </div>
        </div>
        <div className="stat-item">
          <div className="stat-icon">💰</div>
          <div className="stat-info">
            <h4>Total Volume</h4>
            <p>{formatCurrency(transactionData.totalVolume)}</p>
          </div>
        </div>
        <div className="stat-item">
          <div className="stat-icon">📈</div>
          <div className="stat-info">
            <h4>Rata-rata Transaksi</h4>
            <p>{formatCurrency(transactionData.averageTransaction)}</p>
          </div>
        </div>
        <div className="stat-item">
          <div className="stat-icon">✅</div>
          <div className="stat-info">
            <h4>Tingkat Keberhasilan</h4>
            <p>{transactionData.successRate}%</p>
          </div>
        </div>
      </div>

      <div className="transaction-breakdown">
        <h4>Breakdown Transaksi</h4>
        <div className="breakdown-grid">
          <div className="breakdown-item">
            <span>Transfer</span>
            <span>45%</span>
          </div>
          <div className="breakdown-item">
            <span>Deposit</span>
            <span>25%</span>
          </div>
          <div className="breakdown-item">
            <span>Penarikan</span>
            <span>20%</span>
          </div>
          <div className="breakdown-item">
            <span>Pembayaran</span>
            <span>10%</span>
          </div>
        </div>
      </div>
    </div>
  );

  const renderLoanReport = () => (
    <div className="report-content">
      <div className="report-header">
        <h3>Laporan Pinjaman</h3>
        <p>Periode: {dateRange.from} s/d {dateRange.to}</p>
      </div>

      <div className="loan-stats">
        <div className="stat-item">
          <div className="stat-icon">📊</div>
          <div className="stat-info">
            <h4>Total Pinjaman</h4>
            <p>{formatNumber(loanData.totalLoans)}</p>
          </div>
        </div>
        <div className="stat-item">
          <div className="stat-icon">💰</div>
          <div className="stat-info">
            <h4>Outstanding</h4>
            <p>{formatCurrency(loanData.totalOutstanding)}</p>
          </div>
        </div>
        <div className="stat-item">
          <div className="stat-icon">📈</div>
          <div className="stat-info">
            <h4>Rata-rata Pinjaman</h4>
            <p>{formatCurrency(loanData.averageLoanSize)}</p>
          </div>
        </div>
        <div className="stat-item">
          <div className="stat-icon">⚠️</div>
          <div className="stat-info">
            <h4>Tingkat Default</h4>
            <p>{loanData.defaultRate}%</p>
          </div>
        </div>
      </div>

      <div className="loan-performance">
        <h4>Performa Pinjaman</h4>
        <div className="performance-grid">
          <div className="performance-item">
            <span>Pinjaman Aktif</span>
            <span>1,180 (94.4%)</span>
          </div>
          <div className="performance-item">
            <span>Pinjaman Lancar</span>
            <span>1,150 (92.0%)</span>
          </div>
          <div className="performance-item">
            <span>Pinjaman Macet</span>
            <span>29 (2.3%)</span>
          </div>
          <div className="performance-item">
            <span>Tingkat Recovery</span>
            <span>{loanData.recoveryRate}%</span>
          </div>
        </div>
      </div>
    </div>
  );

  const renderReport = () => {
    switch (selectedReport) {
      case 'financial':
        return renderFinancialReport();
      case 'transactions':
        return renderTransactionReport();
      case 'loans':
        return renderLoanReport();
      default:
        return (
          <div className="report-content">
            <div className="report-header">
              <h3>Pilih Jenis Laporan</h3>
              <p>Silakan pilih jenis laporan yang ingin Anda lihat</p>
            </div>
          </div>
        );
    }
  };

  return (
    <div className="page-container">
      <div className="page-header">
        <h1>Laporan Bank</h1>
        <p>Generate dan lihat laporan keuangan bank</p>
      </div>

      <div className="reports-controls">
        <div className="date-range">
          <div className="date-input">
            <label>Dari Tanggal</label>
            <input
              type="date"
              value={dateRange.from}
              onChange={(e) => setDateRange(prev => ({ ...prev, from: e.target.value }))}
            />
          </div>
          <div className="date-input">
            <label>Sampai Tanggal</label>
            <input
              type="date"
              value={dateRange.to}
              onChange={(e) => setDateRange(prev => ({ ...prev, to: e.target.value }))}
            />
          </div>
        </div>

        <div className="report-actions">
          <button className="btn btn-primary">
            📊 Generate Laporan
          </button>
          <button className="btn btn-secondary">
            📄 Export PDF
          </button>
          <button className="btn btn-secondary">
            📊 Export Excel
          </button>
        </div>
      </div>

      <div className="reports-layout">
        <div className="report-types">
          <h3>Jenis Laporan</h3>
          <div className="report-type-list">
            {reportTypes.map((type) => (
              <button
                key={type.id}
                className={`report-type-item ${selectedReport === type.id ? 'active' : ''}`}
                onClick={() => setSelectedReport(type.id)}
              >
                <span className="type-icon">{type.icon}</span>
                <div className="type-info">
                  <h4>{type.name}</h4>
                  <p>{type.description}</p>
                </div>
              </button>
            ))}
          </div>
        </div>

        <div className="report-display">
          {renderReport()}
        </div>
      </div>
    </div>
  );
};

export default ReportsPage;
