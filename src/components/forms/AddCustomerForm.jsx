import React, { useState } from 'react';
import './FormStyles.css';

const AddCustomerForm = ({ onSubmit, onCancel }) => {
  const [formData, setFormData] = useState({
    firstName: '',
    lastName: '',
    email: '',
    phone: '',
    address: '',
    city: '',
    postalCode: '',
    dateOfBirth: '',
    idNumber: '',
    occupation: '',
    monthlyIncome: '',
    accountType: 'savings'
  });

  const [errors, setErrors] = useState({});

  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData(prev => ({
      ...prev,
      [name]: value
    }));
    
    // Clear error when user starts typing
    if (errors[name]) {
      setErrors(prev => ({
        ...prev,
        [name]: ''
      }));
    }
  };

  const validateForm = () => {
    const newErrors = {};

    if (!formData.firstName.trim()) newErrors.firstName = 'Nama depan wajib diisi';
    if (!formData.lastName.trim()) newErrors.lastName = 'Nama belakang wajib diisi';
    if (!formData.email.trim()) newErrors.email = 'Email wajib diisi';
    else if (!/\S+@\S+\.\S+/.test(formData.email)) newErrors.email = 'Format email tidak valid';
    if (!formData.phone.trim()) newErrors.phone = 'Nomor telepon wajib diisi';
    if (!formData.address.trim()) newErrors.address = 'Alamat wajib diisi';
    if (!formData.city.trim()) newErrors.city = 'Kota wajib diisi';
    if (!formData.postalCode.trim()) newErrors.postalCode = 'Kode pos wajib diisi';
    if (!formData.dateOfBirth) newErrors.dateOfBirth = 'Tanggal lahir wajib diisi';
    if (!formData.idNumber.trim()) newErrors.idNumber = 'Nomor KTP wajib diisi';
    if (!formData.occupation.trim()) newErrors.occupation = 'Pekerjaan wajib diisi';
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

  return (
    <form onSubmit={handleSubmit} className="form-container">
      <div className="form-section">
        <h3>Informasi Pribadi</h3>
        <div className="form-row">
          <div className="form-group">
            <label htmlFor="firstName">Nama Depan *</label>
            <input
              type="text"
              id="firstName"
              name="firstName"
              value={formData.firstName}
              onChange={handleChange}
              className={errors.firstName ? 'error' : ''}
              placeholder="Masukkan nama depan"
            />
            {errors.firstName && <span className="error-message">{errors.firstName}</span>}
          </div>
          <div className="form-group">
            <label htmlFor="lastName">Nama Belakang *</label>
            <input
              type="text"
              id="lastName"
              name="lastName"
              value={formData.lastName}
              onChange={handleChange}
              className={errors.lastName ? 'error' : ''}
              placeholder="Masukkan nama belakang"
            />
            {errors.lastName && <span className="error-message">{errors.lastName}</span>}
          </div>
        </div>

        <div className="form-row">
          <div className="form-group">
            <label htmlFor="email">Email *</label>
            <input
              type="email"
              id="email"
              name="email"
              value={formData.email}
              onChange={handleChange}
              className={errors.email ? 'error' : ''}
              placeholder="contoh@email.com"
            />
            {errors.email && <span className="error-message">{errors.email}</span>}
          </div>
          <div className="form-group">
            <label htmlFor="phone">Nomor Telepon *</label>
            <input
              type="tel"
              id="phone"
              name="phone"
              value={formData.phone}
              onChange={handleChange}
              className={errors.phone ? 'error' : ''}
              placeholder="08123456789"
            />
            {errors.phone && <span className="error-message">{errors.phone}</span>}
          </div>
        </div>

        <div className="form-row">
          <div className="form-group">
            <label htmlFor="dateOfBirth">Tanggal Lahir *</label>
            <input
              type="date"
              id="dateOfBirth"
              name="dateOfBirth"
              value={formData.dateOfBirth}
              onChange={handleChange}
              className={errors.dateOfBirth ? 'error' : ''}
            />
            {errors.dateOfBirth && <span className="error-message">{errors.dateOfBirth}</span>}
          </div>
          <div className="form-group">
            <label htmlFor="idNumber">Nomor KTP *</label>
            <input
              type="text"
              id="idNumber"
              name="idNumber"
              value={formData.idNumber}
              onChange={handleChange}
              className={errors.idNumber ? 'error' : ''}
              placeholder="1234567890123456"
              maxLength="16"
            />
            {errors.idNumber && <span className="error-message">{errors.idNumber}</span>}
          </div>
        </div>
      </div>

      <div className="form-section">
        <h3>Alamat</h3>
        <div className="form-group">
          <label htmlFor="address">Alamat Lengkap *</label>
          <textarea
            id="address"
            name="address"
            value={formData.address}
            onChange={handleChange}
            className={errors.address ? 'error' : ''}
            placeholder="Masukkan alamat lengkap"
            rows="3"
          />
          {errors.address && <span className="error-message">{errors.address}</span>}
        </div>

        <div className="form-row">
          <div className="form-group">
            <label htmlFor="city">Kota *</label>
            <input
              type="text"
              id="city"
              name="city"
              value={formData.city}
              onChange={handleChange}
              className={errors.city ? 'error' : ''}
              placeholder="Jakarta"
            />
            {errors.city && <span className="error-message">{errors.city}</span>}
          </div>
          <div className="form-group">
            <label htmlFor="postalCode">Kode Pos *</label>
            <input
              type="text"
              id="postalCode"
              name="postalCode"
              value={formData.postalCode}
              onChange={handleChange}
              className={errors.postalCode ? 'error' : ''}
              placeholder="12345"
              maxLength="5"
            />
            {errors.postalCode && <span className="error-message">{errors.postalCode}</span>}
          </div>
        </div>
      </div>

      <div className="form-section">
        <h3>Informasi Keuangan</h3>
        <div className="form-row">
          <div className="form-group">
            <label htmlFor="occupation">Pekerjaan *</label>
            <input
              type="text"
              id="occupation"
              name="occupation"
              value={formData.occupation}
              onChange={handleChange}
              className={errors.occupation ? 'error' : ''}
              placeholder="Software Engineer"
            />
            {errors.occupation && <span className="error-message">{errors.occupation}</span>}
          </div>
          <div className="form-group">
            <label htmlFor="monthlyIncome">Pendapatan Bulanan *</label>
            <input
              type="number"
              id="monthlyIncome"
              name="monthlyIncome"
              value={formData.monthlyIncome}
              onChange={handleChange}
              className={errors.monthlyIncome ? 'error' : ''}
              placeholder="5000000"
              min="0"
            />
            {errors.monthlyIncome && <span className="error-message">{errors.monthlyIncome}</span>}
          </div>
        </div>

        <div className="form-group">
          <label htmlFor="accountType">Jenis Rekening</label>
          <select
            id="accountType"
            name="accountType"
            value={formData.accountType}
            onChange={handleChange}
          >
            <option value="savings">Tabungan</option>
            <option value="checking">Giro</option>
            <option value="business">Bisnis</option>
          </select>
        </div>
      </div>

      <div className="form-actions">
        <button type="button" onClick={onCancel} className="btn btn-secondary">
          Batal
        </button>
        <button type="submit" className="btn btn-primary">
          Tambah Nasabah
        </button>
      </div>
    </form>
  );
};

export default AddCustomerForm;
