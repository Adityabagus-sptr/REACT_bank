import React, { useState } from 'react';
import './FormStyles.css';

const LoanForm = ({ onSubmit, onCancel }) => {
  const [formData, setFormData] = useState({
    customerId: '',
    loanType: 'personal',
    amount: '',
    term: '12',
    interestRate: '12',
    purpose: '',
    collateral: '',
    monthlyIncome: '',
    employmentStatus: 'employed'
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

    if (!formData.customerId.trim()) newErrors.customerId = 'ID Nasabah wajib diisi';
    if (!formData.amount.trim()) newErrors.amount = 'Jumlah pinjaman wajib diisi';
    else if (parseFloat(formData.amount) <= 0) newErrors.amount = 'Jumlah harus lebih dari 0';
    if (!formData.purpose.trim()) newErrors.purpose = 'Tujuan pinjaman wajib diisi';
    if (!formData.monthlyIncome.trim()) newErrors.monthlyIncome = 'Pendapatan bulanan wajib diisi';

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

  const calculateMonthlyPayment = () => {
    if (!formData.amount || !formData.term || !formData.interestRate) return 0;
    
    const principal = parseFloat(formData.amount);
    const monthlyRate = parseFloat(formData.interestRate) / 100 / 12;
    const numPayments = parseFloat(formData.term);
    
    if (monthlyRate === 0) return principal / numPayments;
    
    return principal * (monthlyRate * Math.pow(1 + monthlyRate, numPayments)) / 
           (Math.pow(1 + monthlyRate, numPayments) - 1);
  };

  const calculateTotalPayment = () => {
    return calculateMonthlyPayment() * parseFloat(formData.term || 0);
  };

  const calculateTotalInterest = () => {
    return calculateTotalPayment() - parseFloat(formData.amount || 0);
  };

  return (
    <form onSubmit={handleSubmit} className="form-container">
      <div className="form-section">
        <h3>Informasi Nasabah</h3>
        
        <div className="form-group">
          <label htmlFor="customerId">ID Nasabah *</label>
          <input
            type="text"
            id="customerId"
            name="customerId"
            value={formData.customerId}
            onChange={handleChange}
            className={errors.customerId ? 'error' : ''}
            placeholder="Masukkan ID nasabah"
          />
          {errors.customerId && <span className="error-message">{errors.customerId}</span>}
        </div>

        <div className="form-group">
          <label htmlFor="monthlyIncome">Pendapatan Bulanan *</label>
          <div className="amount-input-group">
            <span className="currency-symbol">Rp</span>
            <input
              type="number"
              id="monthlyIncome"
              name="monthlyIncome"
              value={formData.monthlyIncome}
              onChange={handleChange}
              className={errors.monthlyIncome ? 'error' : ''}
              placeholder="0"
              min="0"
            />
          </div>
          {errors.monthlyIncome && <span className="error-message">{errors.monthlyIncome}</span>}
        </div>

        <div className="form-group">
          <label htmlFor="employmentStatus">Status Pekerjaan</label>
          <select
            id="employmentStatus"
            name="employmentStatus"
            value={formData.employmentStatus}
            onChange={handleChange}
          >
            <option value="employed">Karyawan Tetap</option>
            <option value="contract">Karyawan Kontrak</option>
            <option value="freelance">Freelancer</option>
            <option value="business">Wiraswasta</option>
            <option value="retired">Pensiunan</option>
          </select>
        </div>
      </div>

      <div className="form-section">
        <h3>Detail Pinjaman</h3>
        
        <div className="form-group">
          <label htmlFor="loanType">Jenis Pinjaman</label>
          <select
            id="loanType"
            name="loanType"
            value={formData.loanType}
            onChange={handleChange}
          >
            <option value="personal">Pinjaman Personal</option>
            <option value="home">Kredit Pemilikan Rumah (KPR)</option>
            <option value="vehicle">Kredit Kendaraan Bermotor (KKB)</option>
            <option value="business">Kredit Usaha</option>
            <option value="education">Kredit Pendidikan</option>
          </select>
        </div>

        <div className="form-row">
          <div className="form-group">
            <label htmlFor="amount">Jumlah Pinjaman *</label>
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
              <option value="6">6 Bulan</option>
              <option value="12">12 Bulan</option>
              <option value="24">24 Bulan</option>
              <option value="36">36 Bulan</option>
              <option value="48">48 Bulan</option>
              <option value="60">60 Bulan</option>
            </select>
          </div>
        </div>

        <div className="form-group">
          <label htmlFor="interestRate">Suku Bunga (% per tahun)</label>
          <input
            type="number"
            id="interestRate"
            name="interestRate"
            value={formData.interestRate}
            onChange={handleChange}
            placeholder="12"
            min="0"
            max="30"
            step="0.1"
          />
        </div>

        <div className="form-group">
          <label htmlFor="purpose">Tujuan Pinjaman *</label>
          <textarea
            id="purpose"
            name="purpose"
            value={formData.purpose}
            onChange={handleChange}
            className={errors.purpose ? 'error' : ''}
            placeholder="Jelaskan tujuan penggunaan pinjaman"
            rows="3"
          />
          {errors.purpose && <span className="error-message">{errors.purpose}</span>}
        </div>

        <div className="form-group">
          <label htmlFor="collateral">Jaminan (Opsional)</label>
          <input
            type="text"
            id="collateral"
            name="collateral"
            value={formData.collateral}
            onChange={handleChange}
            placeholder="Jenis jaminan yang diberikan"
          />
        </div>
      </div>

      <div className="form-section">
        <h3>Perhitungan Angsuran</h3>
        <div className="loan-summary">
          <div className="summary-row">
            <span>Jumlah Pinjaman:</span>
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
            <span>Angsuran per Bulan:</span>
            <span className="amount">{formatCurrency(calculateMonthlyPayment())}</span>
          </div>
          <div className="summary-row">
            <span>Total Bunga:</span>
            <span className="amount">{formatCurrency(calculateTotalInterest())}</span>
          </div>
          <div className="summary-row total">
            <span>Total Pembayaran:</span>
            <span className="amount">{formatCurrency(calculateTotalPayment())}</span>
          </div>
        </div>
      </div>

      <div className="form-actions">
        <button type="button" onClick={onCancel} className="btn btn-secondary">
          Batal
        </button>
        <button type="submit" className="btn btn-primary">
          Ajukan Pinjaman
        </button>
      </div>
    </form>
  );
};

export default LoanForm;
