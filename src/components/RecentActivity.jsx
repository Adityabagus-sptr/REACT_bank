import React from 'react';
import './RecentActivity.css';

const RecentActivity = () => {
  const activities = [
    {
      id: 1,
      type: 'transfer',
      title: 'Transfer Berhasil',
      description: 'Transfer ke rekening 1234567890',
      amount: 'Rp 2.500.000',
      time: '2 menit lalu',
      status: 'success',
      icon: '💳'
    },
    {
      id: 2,
      type: 'deposit',
      title: 'Deposito Dibuat',
      description: 'Deposito 12 bulan senilai Rp 10.000.000',
      amount: 'Rp 10.000.000',
      time: '1 jam lalu',
      status: 'success',
      icon: '💰'
    },
    {
      id: 3,
      type: 'loan',
      title: 'Pinjaman Disetujui',
      description: 'Pinjaman personal untuk renovasi rumah',
      amount: 'Rp 50.000.000',
      time: '3 jam lalu',
      status: 'success',
      icon: '📊'
    },
    {
      id: 4,
      type: 'customer',
      title: 'Nasabah Baru',
      description: 'Registrasi nasabah baru - John Doe',
      amount: '',
      time: '5 jam lalu',
      status: 'info',
      icon: '👥'
    },
    {
      id: 5,
      type: 'card',
      title: 'Kartu Kredit Aktif',
      description: 'Aktivasi kartu kredit Platinum',
      amount: '',
      time: '1 hari lalu',
      status: 'info',
      icon: '💳'
    }
  ];

  const getStatusColor = (status) => {
    switch (status) {
      case 'success': return '#27ae60';
      case 'warning': return '#f39c12';
      case 'error': return '#e74c3c';
      case 'info': return '#3498db';
      default: return '#6c757d';
    }
  };

  return (
    <div className="recent-activity">
      <div className="activity-header">
        <h3>Aktivitas Terbaru</h3>
        <button className="view-all-btn">Lihat Semua</button>
      </div>
      
      <div className="activity-list">
        {activities.map((activity) => (
          <div key={activity.id} className="activity-item">
            <div className="activity-icon" style={{ backgroundColor: getStatusColor(activity.status) + '20' }}>
              <span style={{ color: getStatusColor(activity.status) }}>{activity.icon}</span>
            </div>
            
            <div className="activity-content">
              <div className="activity-main">
                <h4>{activity.title}</h4>
                <p>{activity.description}</p>
              </div>
              
              <div className="activity-meta">
                {activity.amount && (
                  <span className="activity-amount">{activity.amount}</span>
                )}
                <span className="activity-time">{activity.time}</span>
              </div>
            </div>
            
            <div className="activity-status">
              <div 
                className="status-dot" 
                style={{ backgroundColor: getStatusColor(activity.status) }}
              ></div>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
};

export default RecentActivity;
