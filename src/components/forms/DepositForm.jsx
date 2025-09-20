import React, { useState } from 'react';
import './FormStyles.css';

const DepositForm = ({ onSubmit, onCancel }) => {
  const [formData, setFormData] = useState({
    accountNumber: '',
    amount: '',
    depositType: 'savings',
    term: '1',
    interestRate: '3.5',
    description: ''
  });

  const [errors, setErrors] = useState({});

  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData(prev => ({
      ...prev,
      [name]: value
    }));
    
    if (errors[name]) {
      setErrors(prev => ({
        ...prev,
        [name]: ''
      }));
    }
  };

  const validateForm = () => {
    const newErrors = {};

    if (!formData.accountNumber.trim()) newErrors.accountNumber = 'Nomor rekening wajib diisi';
    if (!formData.amount.trim()) newErrors.amount = 'Jumlah deposit wajib diisi';
    else if (parseFloat(formData.amount) <= 0) newErrors.amount = 'Jumlah harus lebih dari 0';

    setErrors(newErrors);
    return Object.keys(newErrors).length === 0;
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    if (validateForm()) {
      onSubmit(formData);
    }
  };

  const formatCurrency = (value) => {
    return new Intl.NumberFormat('id-ID', {
      style: 'currency',
      currency: 'IDR',
      minimumFractionDigits: 0
    }).format(value);
  };

  const calculateInterest = () => {
    if (!formData.amount || !formData.term) return 0;
    const principal = parseFloat(formData.amount);
    const rate = parseFloat(formData.interestRate) / 100;
    const time = parseFloat(formData.term) / 12; // Convert months to years
    return principal * rate * time;
  };

  return (
    <form onSubmit={handleSubmit} className="form-container">
      <div className="form-section">
        <h3>Informasi Deposit</h3>
        
        <div className="form-group">
          <label htmlFor="accountNumber">Nomor Rekening *</label>
          <select
            id="accountNumber"
            name="accountNumber"
            value={formData.accountNumber}
            onChange={handleChange}
            className={errors.accountNumber ? 'error' : ''}
          >
            <option value="">Pilih rekening</option>
            <option value="1234567890">1234567890 - Tabungan Utama (Rp 15.000.000)</option>
            <option value="0987654321">0987654321 - Giro Bisnis (Rp 25.000.000)</option>
          </select>
          {errors.accountNumber && <span className="error-message">{errors.accountNumber}</span>}
        </div>

        <div className="form-group">
          <label htmlFor="depositType">Jenis Deposito</label>
          <select
            id="depositType"
            name="depositType"
            value={formData.depositType}
            onChange={handleChange}
          >
            <option value="savings">Tabungan Berjangka</option>
            <option value="fixed">Deposito Berjangka</option>
            <option value="flexible">Deposito Fleksibel</option>
          </select>
        </div>

        <div className="form-row">
          <div className="form-group">
            <label htmlFor="amount">Jumlah Deposit *</label>
            <div className="amount-input-group">
              <span className="currency-symbol">Rp</span>
              <input
                type="number"
                id="amount"
                name="amount"
                value={formData.amount}
                onChange={handleChange}
                className={errors.amount ? 'error' : ''}
                placeholder="0"
                min="1000000"
                step="100000"
              />
            </div>
            {formData.amount && (
              <div className="amount-preview">
                {formatCurrency(formData.amount)}
              </div>
            )}
            {errors.amount && <span className="error-message">{errors.amount}</span>}
          </div>
          <div className="form-group">
            <label htmlFor="term">Jangka Waktu (Bulan)</label>
            <select
              id="term"
              name="term"
              value={formData.term}
              onChange={handleChange}
            >
              <option value="1">1 Bulan</option>
              <option value="3">3 Bulan</option>
              <option value="6">6 Bulan</option>
              <option value="12">12 Bulan</option>
              <option value="24">24 Bulan</option>
            </select>
          </div>
        </div>

        <div className="form-group">
          <label htmlFor="interestRate">Suku Bunga (%)</label>
          <input
            type="number"
            id="interestRate"
            name="interestRate"
            value={formData.interestRate}
            onChange={handleChange}
            placeholder="3.5"
            min="0"
            max="15"
            step="0.1"
          />
        </div>

        <div className="form-group">
          <label htmlFor="description">Deskripsi (Opsional)</label>
          <textarea
            id="description"
            name="description"
            value={formData.description}
            onChange={handleChange}
            placeholder="Masukkan deskripsi deposit"
            rows="2"
          />
        </div>
      </div>

      <div className="form-section">
        <h3>Perhitungan Bunga</h3>
        <div className="deposit-summary">
          <div className="summary-row">
            <span>Jumlah Deposit:</span>
            <span className="amount">{formData.amount ? formatCurrency(formData.amount) : 'Rp 0'}</span>
          </div>
          <div className="summary-row">
            <span>Jangka Waktu:</span>
            <span>{formData.term} Bulan</span>
          </div>
          <div className="summary-row">
            <span>Suku Bunga:</span>
            <span>{formData.interestRate}% per tahun</span>
          </div>
          <div className="summary-row">
            <span>Bunga yang Diperoleh:</span>
            <span className="amount">{formatCurrency(calculateInterest())}</span>
          </div>
          <div className="summary-row total">
            <span>Total pada Jatuh Tempo:</span>
            <span className="amount">
              {formData.amount ? formatCurrency(parseFloat(formData.amount) + calculateInterest()) : 'Rp 0'}
            </span>
          </div>
        </div>
      </div>

      <div className="form-actions">
        <button type="button" onClick={onCancel} className="btn btn-secondary">
          Batal
        </button>
        <button type="submit" className="btn btn-primary">
          Buat Deposito
        </button>
      </div>
    </form>
  );
};

export default DepositForm;
