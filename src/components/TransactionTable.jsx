import React from 'react';
import './TransactionTable.css';

const TransactionTable = () => {
  const transactions = [
    {
      id: 'TXN001',
      type: 'Transfer',
      from: 'John Doe',
      to: 'Jane Smith',
      amount: 'Rp 2.500.000',
      status: 'completed',
      date: '2024-01-15 14:30',
      time: '2 jam lalu'
    },
    {
      id: 'TXN002',
      type: 'Deposit',
      from: 'ATM Center',
      to: 'Mike Johnson',
      amount: 'Rp 5.000.000',
      status: 'completed',
      date: '2024-01-15 12:15',
      time: '4 jam lalu'
    },
    {
      id: 'TXN003',
      type: 'Withdrawal',
      from: 'Sarah Wilson',
      to: 'ATM Branch',
      amount: 'Rp 1.200.000',
      status: 'pending',
      date: '2024-01-15 10:45',
      time: '6 jam lalu'
    },
    {
      id: 'TXN004',
      type: 'Payment',
      from: 'David Brown',
      to: 'Electric Company',
      amount: 'Rp 850.000',
      status: 'completed',
      date: '2024-01-15 09:20',
      time: '7 jam lalu'
    },
    {
      id: 'TXN005',
      type: 'Transfer',
      from: 'Lisa Davis',
      to: 'Robert Miller',
      amount: 'Rp 3.750.000',
      status: 'failed',
      date: '2024-01-15 08:10',
      time: '8 jam lalu'
    }
  ];

  const getStatusClass = (status) => {
    switch (status) {
      case 'completed': return 'status-completed';
      case 'pending': return 'status-pending';
      case 'failed': return 'status-failed';
      default: return '';
    }
  };

  const getStatusText = (status) => {
    switch (status) {
      case 'completed': return 'Selesai';
      case 'pending': return 'Menunggu';
      case 'failed': return 'Gagal';
      default: return status;
    }
  };

  return (
    <div className="transaction-table-container">
      <div className="table-header">
        <h3>Transaksi Terbaru</h3>
        <button className="view-all-btn">Lihat Semua</button>
      </div>
      
      <div className="table-wrapper">
        <table className="transaction-table">
          <thead>
            <tr>
              <th>ID Transaksi</th>
              <th>Tipe</th>
              <th>Dari</th>
              <th>Ke</th>
              <th>Jumlah</th>
              <th>Status</th>
              <th>Waktu</th>
            </tr>
          </thead>
          <tbody>
            {transactions.map((transaction) => (
              <tr key={transaction.id}>
                <td className="transaction-id">{transaction.id}</td>
                <td className="transaction-type">
                  <span className={`type-badge ${transaction.type.toLowerCase()}`}>
                    {transaction.type}
                  </span>
                </td>
                <td className="transaction-from">{transaction.from}</td>
                <td className="transaction-to">{transaction.to}</td>
                <td className="transaction-amount">{transaction.amount}</td>
                <td className="transaction-status">
                  <span className={`status-badge ${getStatusClass(transaction.status)}`}>
                    {getStatusText(transaction.status)}
                  </span>
                </td>
                <td className="transaction-time">
                  <div className="time-info">
                    <span className="date">{transaction.date}</span>
                    <span className="time-ago">{transaction.time}</span>
                  </div>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
};

export default TransactionTable;
