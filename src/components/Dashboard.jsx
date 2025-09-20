import React, { useState } from 'react';
import StatsCard from './StatsCard';
import Chart from './Chart';
import TransactionTable from './TransactionTable';
import QuickActions from './QuickActions';
import RecentActivity from './RecentActivity';
import Modal from './Modal';
import AddCustomerForm from './forms/AddCustomerForm';
import TransferForm from './forms/TransferForm';
import DepositForm from './forms/DepositForm';
import LoanForm from './forms/LoanForm';
import './Dashboard.css';

const Dashboard = () => {
  const [activeModal, setActiveModal] = useState(null);

  const statsData = [
    {
      title: 'Total Nasabah',
      value: '125,847',
      change: '+12.5%',
      icon: '👥',
      color: 'blue',
      trend: 'up'
    },
    {
      title: 'Total Saldo',
      value: 'Rp 2.4T',
      change: '+8.2%',
      icon: '💰',
      color: 'green',
      trend: 'up'
    },
    {
      title: 'Transaksi Hari Ini',
      value: '3,247',
      change: '+15.3%',
      icon: '💳',
      color: 'orange',
      trend: 'up'
    },
    {
      title: 'Pinjaman Aktif',
      value: 'Rp 850M',
      change: '-2.1%',
      icon: '📊',
      color: 'red',
      trend: 'down'
    }
  ];

  const handleFormSubmit = (formData, formType) => {
    console.log(`${formType} submitted:`, formData);
    // Here you would typically send data to your backend
    alert(`${formType} berhasil diproses!`);
    setActiveModal(null);
  };

  const handleQuickAction = (actionId) => {
    console.log('Quick action clicked:', actionId);
    // Handle quick actions
    alert(`Layanan ${actionId} akan segera tersedia!`);
  };

  const renderModal = () => {
    switch (activeModal) {
      case 'addCustomer':
        return (
          <Modal
            isOpen={true}
            onClose={() => setActiveModal(null)}
            title="Tambah Nasabah Baru"
            size="large"
          >
            <AddCustomerForm
              onSubmit={(data) => handleFormSubmit(data, 'Tambah Nasabah')}
              onCancel={() => setActiveModal(null)}
            />
          </Modal>
        );
      case 'transfer':
        return (
          <Modal
            isOpen={true}
            onClose={() => setActiveModal(null)}
            title="Transfer Dana"
            size="medium"
          >
            <TransferForm
              onSubmit={(data) => handleFormSubmit(data, 'Transfer')}
              onCancel={() => setActiveModal(null)}
            />
          </Modal>
        );
      case 'deposit':
        return (
          <Modal
            isOpen={true}
            onClose={() => setActiveModal(null)}
            title="Buat Deposito"
            size="medium"
          >
            <DepositForm
              onSubmit={(data) => handleFormSubmit(data, 'Deposito')}
              onCancel={() => setActiveModal(null)}
            />
          </Modal>
        );
      case 'loan':
        return (
          <Modal
            isOpen={true}
            onClose={() => setActiveModal(null)}
            title="Ajukan Pinjaman"
            size="large"
          >
            <LoanForm
              onSubmit={(data) => handleFormSubmit(data, 'Pinjaman')}
              onCancel={() => setActiveModal(null)}
            />
          </Modal>
        );
      default:
        return null;
    }
  };

  return (
    <div className="dashboard">
      <div className="dashboard-header">
        <div className="header-content">
          <div className="header-text">
            <h1>Dashboard Bank</h1>
            <p>Selamat datang kembali! Berikut adalah ringkasan aktivitas bank hari ini.</p>
          </div>
          <div className="header-actions">
            <button 
              className="action-btn primary"
              onClick={() => setActiveModal('addCustomer')}
            >
              <span className="btn-icon">👥</span>
              Tambah Nasabah
            </button>
            <button 
              className="action-btn secondary"
              onClick={() => setActiveModal('transfer')}
            >
              <span className="btn-icon">💳</span>
              Transfer
            </button>
            <button 
              className="action-btn success"
              onClick={() => setActiveModal('deposit')}
            >
              <span className="btn-icon">💰</span>
              Deposito
            </button>
            <button 
              className="action-btn warning"
              onClick={() => setActiveModal('loan')}
            >
              <span className="btn-icon">📊</span>
              Pinjaman
            </button>
          </div>
        </div>
      </div>

      <div className="stats-grid">
        {statsData.map((stat, index) => (
          <StatsCard
            key={index}
            title={stat.title}
            value={stat.value}
            change={stat.change}
            icon={stat.icon}
            color={stat.color}
            trend={stat.trend}
          />
        ))}
      </div>

      <div className="charts-grid">
        <div className="chart-section">
          <Chart title="Trend Transaksi Bulanan" type="line" />
        </div>
        <div className="chart-section">
          <Chart title="Volume Transaksi Harian" type="bar" />
        </div>
      </div>

      <div className="dashboard-grid">
        <div className="grid-left">
          <TransactionTable />
          <QuickActions onActionClick={handleQuickAction} />
        </div>
        <div className="grid-right">
          <RecentActivity />
        </div>
      </div>
      
      {renderModal()}
    </div>
  );
};

export default Dashboard;
