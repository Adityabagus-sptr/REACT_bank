import React, { useState } from 'react';
import './FormStyles.css';

const TransferForm = ({ onSubmit, onCancel }) => {
  const [formData, setFormData] = useState({
    fromAccount: '',
    toAccount: '',
    amount: '',
    description: '',
    transferType: 'internal'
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

    if (!formData.fromAccount.trim()) newErrors.fromAccount = 'Rekening pengirim wajib diisi';
    if (!formData.toAccount.trim()) newErrors.toAccount = 'Rekening penerima wajib diisi';
    if (!formData.amount.trim()) newErrors.amount = 'Jumlah transfer wajib diisi';
    else if (parseFloat(formData.amount) <= 0) newErrors.amount = 'Jumlah harus lebih dari 0';
    if (!formData.description.trim()) newErrors.description = 'Deskripsi wajib diisi';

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

  return (
    <form onSubmit={handleSubmit} className="form-container">
      <div className="form-section">
        <h3>Informasi Transfer</h3>
        
        <div className="form-group">
          <label htmlFor="transferType">Jenis Transfer</label>
          <select
            id="transferType"
            name="transferType"
            value={formData.transferType}
            onChange={handleChange}
          >
            <option value="internal">Transfer Internal</option>
            <option value="external">Transfer Eksternal</option>
            <option value="international">Transfer Internasional</option>
          </select>
        </div>

        <div className="form-row">
          <div className="form-group">
            <label htmlFor="fromAccount">Dari Rekening *</label>
            <select
              id="fromAccount"
              name="fromAccount"
              value={formData.fromAccount}
              onChange={handleChange}
              className={errors.fromAccount ? 'error' : ''}
            >
              <option value="">Pilih rekening pengirim</option>
              <option value="1234567890">1234567890 - Tabungan Utama (Rp 15.000.000)</option>
              <option value="0987654321">0987654321 - Giro Bisnis (Rp 25.000.000)</option>
            </select>
            {errors.fromAccount && <span className="error-message">{errors.fromAccount}</span>}
          </div>
          <div className="form-group">
            <label htmlFor="toAccount">Ke Rekening *</label>
            <input
              type="text"
              id="toAccount"
              name="toAccount"
              value={formData.toAccount}
              onChange={handleChange}
              className={errors.toAccount ? 'error' : ''}
              placeholder="Masukkan nomor rekening tujuan"
            />
            {errors.toAccount && <span className="error-message">{errors.toAccount}</span>}
          </div>
        </div>

        <div className="form-group">
          <label htmlFor="amount">Jumlah Transfer *</label>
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
              min="0"
              step="1000"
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
          <label htmlFor="description">Deskripsi Transfer *</label>
          <textarea
            id="description"
            name="description"
            value={formData.description}
            onChange={handleChange}
            className={errors.description ? 'error' : ''}
            placeholder="Masukkan deskripsi transfer"
            rows="3"
          />
          {errors.description && <span className="error-message">{errors.description}</span>}
        </div>
      </div>

      <div className="form-section">
        <h3>Ringkasan Transfer</h3>
        <div className="transfer-summary">
          <div className="summary-row">
            <span>Dari Rekening:</span>
            <span>{formData.fromAccount || 'Belum dipilih'}</span>
          </div>
          <div className="summary-row">
            <span>Ke Rekening:</span>
            <span>{formData.toAccount || 'Belum diisi'}</span>
          </div>
          <div className="summary-row">
            <span>Jumlah:</span>
            <span className="amount">{formData.amount ? formatCurrency(formData.amount) : 'Rp 0'}</span>
          </div>
          <div className="summary-row">
            <span>Biaya Admin:</span>
            <span>Rp 6.500</span>
          </div>
          <div className="summary-row total">
            <span>Total:</span>
            <span className="amount">
              {formData.amount ? formatCurrency(parseFloat(formData.amount) + 6500) : 'Rp 6.500'}
            </span>
          </div>
        </div>
      </div>

      <div className="form-actions">
        <button type="button" onClick={onCancel} className="btn btn-secondary">
          Batal
        </button>
        <button type="submit" className="btn btn-primary">
          Proses Transfer
        </button>
      </div>
    </form>
  );
};

export default TransferForm;
