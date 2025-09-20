import React, { useState } from 'react';
import './PageStyles.css';

const SettingsPage = () => {
  const [activeTab, setActiveTab] = useState('general');
  const [settings, setSettings] = useState({
    general: {
      bankName: 'Bank Digital Indonesia',
      bankCode: 'BDI001',
      address: 'Jl. Sudirman No. 123, Jakarta Pusat',
      phone: '021-12345678',
      email: 'info@bankdigital.co.id',
      website: 'www.bankdigital.co.id',
      timezone: 'Asia/Jakarta',
      currency: 'IDR',
      language: 'id'
    },
    security: {
      sessionTimeout: 30,
      maxLoginAttempts: 5,
      passwordMinLength: 8,
      requireTwoFactor: true,
      enableAuditLog: true,
      ipWhitelist: '',
      encryptionLevel: 'AES-256'
    },
    notifications: {
      emailNotifications: true,
      smsNotifications: true,
      pushNotifications: true,
      transactionAlerts: true,
      systemAlerts: true,
      marketingEmails: false,
      maintenanceAlerts: true
    },
    limits: {
      dailyTransferLimit: 100000000,
      monthlyTransferLimit: 1000000000,
      dailyWithdrawalLimit: 50000000,
      maxTransactionAmount: 500000000,
      minDepositAmount: 100000,
      maxDepositAmount: 1000000000
    },
    fees: {
      transferFee: 6500,
      withdrawalFee: 5000,
      monthlyAccountFee: 15000,
      creditCardAnnualFee: 500000,
      loanProcessingFee: 250000,
      depositEarlyWithdrawalFee: 100000
    }
  });

  const tabs = [
    { id: 'general', name: 'Umum', icon: '⚙️' },
    { id: 'security', name: 'Keamanan', icon: '🔒' },
    { id: 'notifications', name: 'Notifikasi', icon: '🔔' },
    { id: 'limits', name: 'Limit', icon: '📊' },
    { id: 'fees', name: 'Biaya', icon: '💰' }
  ];

  const handleSettingChange = (category, key, value) => {
    setSettings(prev => ({
      ...prev,
      [category]: {
        ...prev[category],
        [key]: value
      }
    }));
  };

  const handleSaveSettings = () => {
    // Here you would typically save to backend
    alert('Pengaturan berhasil disimpan!');
  };

  const formatCurrency = (amount) => {
    return new Intl.NumberFormat('id-ID', {
      style: 'currency',
      currency: 'IDR',
      minimumFractionDigits: 0
    }).format(amount);
  };

  const renderGeneralSettings = () => (
    <div className="settings-content">
      <h3>Pengaturan Umum</h3>
      <div className="settings-grid">
        <div className="setting-group">
          <label>Nama Bank</label>
          <input
            type="text"
            value={settings.general.bankName}
            onChange={(e) => handleSettingChange('general', 'bankName', e.target.value)}
          />
        </div>
        <div className="setting-group">
          <label>Kode Bank</label>
          <input
            type="text"
            value={settings.general.bankCode}
            onChange={(e) => handleSettingChange('general', 'bankCode', e.target.value)}
          />
        </div>
        <div className="setting-group full-width">
          <label>Alamat</label>
          <textarea
            value={settings.general.address}
            onChange={(e) => handleSettingChange('general', 'address', e.target.value)}
            rows="3"
          />
        </div>
        <div className="setting-group">
          <label>Telepon</label>
          <input
            type="tel"
            value={settings.general.phone}
            onChange={(e) => handleSettingChange('general', 'phone', e.target.value)}
          />
        </div>
        <div className="setting-group">
          <label>Email</label>
          <input
            type="email"
            value={settings.general.email}
            onChange={(e) => handleSettingChange('general', 'email', e.target.value)}
          />
        </div>
        <div className="setting-group">
          <label>Website</label>
          <input
            type="url"
            value={settings.general.website}
            onChange={(e) => handleSettingChange('general', 'website', e.target.value)}
          />
        </div>
        <div className="setting-group">
          <label>Zona Waktu</label>
          <select
            value={settings.general.timezone}
            onChange={(e) => handleSettingChange('general', 'timezone', e.target.value)}
          >
            <option value="Asia/Jakarta">Asia/Jakarta (WIB)</option>
            <option value="Asia/Makassar">Asia/Makassar (WITA)</option>
            <option value="Asia/Jayapura">Asia/Jayapura (WIT)</option>
          </select>
        </div>
        <div className="setting-group">
          <label>Mata Uang</label>
          <select
            value={settings.general.currency}
            onChange={(e) => handleSettingChange('general', 'currency', e.target.value)}
          >
            <option value="IDR">Rupiah (IDR)</option>
            <option value="USD">US Dollar (USD)</option>
            <option value="EUR">Euro (EUR)</option>
          </select>
        </div>
      </div>
    </div>
  );

  const renderSecuritySettings = () => (
    <div className="settings-content">
      <h3>Pengaturan Keamanan</h3>
      <div className="settings-grid">
        <div className="setting-group">
          <label>Timeout Sesi (menit)</label>
          <input
            type="number"
            value={settings.security.sessionTimeout}
            onChange={(e) => handleSettingChange('security', 'sessionTimeout', parseInt(e.target.value))}
            min="5"
            max="120"
          />
        </div>
        <div className="setting-group">
          <label>Maksimal Percobaan Login</label>
          <input
            type="number"
            value={settings.security.maxLoginAttempts}
            onChange={(e) => handleSettingChange('security', 'maxLoginAttempts', parseInt(e.target.value))}
            min="3"
            max="10"
          />
        </div>
        <div className="setting-group">
          <label>Panjang Minimum Password</label>
          <input
            type="number"
            value={settings.security.passwordMinLength}
            onChange={(e) => handleSettingChange('security', 'passwordMinLength', parseInt(e.target.value))}
            min="6"
            max="20"
          />
        </div>
        <div className="setting-group">
          <label>Level Enkripsi</label>
          <select
            value={settings.security.encryptionLevel}
            onChange={(e) => handleSettingChange('security', 'encryptionLevel', e.target.value)}
          >
            <option value="AES-128">AES-128</option>
            <option value="AES-256">AES-256</option>
            <option value="RSA-2048">RSA-2048</option>
          </select>
        </div>
        <div className="setting-group full-width">
          <label>IP Whitelist (pisahkan dengan koma)</label>
          <textarea
            value={settings.security.ipWhitelist}
            onChange={(e) => handleSettingChange('security', 'ipWhitelist', e.target.value)}
            placeholder="192.168.1.1, 10.0.0.1"
            rows="2"
          />
        </div>
        <div className="setting-group checkbox-group">
          <label className="checkbox-label">
            <input
              type="checkbox"
              checked={settings.security.requireTwoFactor}
              onChange={(e) => handleSettingChange('security', 'requireTwoFactor', e.target.checked)}
            />
            <span className="checkmark"></span>
            Wajibkan Two-Factor Authentication
          </label>
        </div>
        <div className="setting-group checkbox-group">
          <label className="checkbox-label">
            <input
              type="checkbox"
              checked={settings.security.enableAuditLog}
              onChange={(e) => handleSettingChange('security', 'enableAuditLog', e.target.checked)}
            />
            <span className="checkmark"></span>
            Aktifkan Audit Log
          </label>
        </div>
      </div>
    </div>
  );

  const renderNotificationSettings = () => (
    <div className="settings-content">
      <h3>Pengaturan Notifikasi</h3>
      <div className="settings-grid">
        <div className="setting-group checkbox-group">
          <label className="checkbox-label">
            <input
              type="checkbox"
              checked={settings.notifications.emailNotifications}
              onChange={(e) => handleSettingChange('notifications', 'emailNotifications', e.target.checked)}
            />
            <span className="checkmark"></span>
            Notifikasi Email
          </label>
        </div>
        <div className="setting-group checkbox-group">
          <label className="checkbox-label">
            <input
              type="checkbox"
              checked={settings.notifications.smsNotifications}
              onChange={(e) => handleSettingChange('notifications', 'smsNotifications', e.target.checked)}
            />
            <span className="checkmark"></span>
            Notifikasi SMS
          </label>
        </div>
        <div className="setting-group checkbox-group">
          <label className="checkbox-label">
            <input
              type="checkbox"
              checked={settings.notifications.pushNotifications}
              onChange={(e) => handleSettingChange('notifications', 'pushNotifications', e.target.checked)}
            />
            <span className="checkmark"></span>
            Push Notifications
          </label>
        </div>
        <div className="setting-group checkbox-group">
          <label className="checkbox-label">
            <input
              type="checkbox"
              checked={settings.notifications.transactionAlerts}
              onChange={(e) => handleSettingChange('notifications', 'transactionAlerts', e.target.checked)}
            />
            <span className="checkmark"></span>
            Alert Transaksi
          </label>
        </div>
        <div className="setting-group checkbox-group">
          <label className="checkbox-label">
            <input
              type="checkbox"
              checked={settings.notifications.systemAlerts}
              onChange={(e) => handleSettingChange('notifications', 'systemAlerts', e.target.checked)}
            />
            <span className="checkmark"></span>
            Alert Sistem
          </label>
        </div>
        <div className="setting-group checkbox-group">
          <label className="checkbox-label">
            <input
              type="checkbox"
              checked={settings.notifications.marketingEmails}
              onChange={(e) => handleSettingChange('notifications', 'marketingEmails', e.target.checked)}
            />
            <span className="checkmark"></span>
            Email Marketing
          </label>
        </div>
        <div className="setting-group checkbox-group">
          <label className="checkbox-label">
            <input
              type="checkbox"
              checked={settings.notifications.maintenanceAlerts}
              onChange={(e) => handleSettingChange('notifications', 'maintenanceAlerts', e.target.checked)}
            />
            <span className="checkmark"></span>
            Alert Maintenance
          </label>
        </div>
      </div>
    </div>
  );

  const renderLimitSettings = () => (
    <div className="settings-content">
      <h3>Pengaturan Limit</h3>
      <div className="settings-grid">
        <div className="setting-group">
          <label>Limit Transfer Harian</label>
          <input
            type="number"
            value={settings.limits.dailyTransferLimit}
            onChange={(e) => handleSettingChange('limits', 'dailyTransferLimit', parseInt(e.target.value))}
          />
          <span className="setting-hint">{formatCurrency(settings.limits.dailyTransferLimit)}</span>
        </div>
        <div className="setting-group">
          <label>Limit Transfer Bulanan</label>
          <input
            type="number"
            value={settings.limits.monthlyTransferLimit}
            onChange={(e) => handleSettingChange('limits', 'monthlyTransferLimit', parseInt(e.target.value))}
          />
          <span className="setting-hint">{formatCurrency(settings.limits.monthlyTransferLimit)}</span>
        </div>
        <div className="setting-group">
          <label>Limit Penarikan Harian</label>
          <input
            type="number"
            value={settings.limits.dailyWithdrawalLimit}
            onChange={(e) => handleSettingChange('limits', 'dailyWithdrawalLimit', parseInt(e.target.value))}
          />
          <span className="setting-hint">{formatCurrency(settings.limits.dailyWithdrawalLimit)}</span>
        </div>
        <div className="setting-group">
          <label>Maksimal Jumlah Transaksi</label>
          <input
            type="number"
            value={settings.limits.maxTransactionAmount}
            onChange={(e) => handleSettingChange('limits', 'maxTransactionAmount', parseInt(e.target.value))}
          />
          <span className="setting-hint">{formatCurrency(settings.limits.maxTransactionAmount)}</span>
        </div>
        <div className="setting-group">
          <label>Minimum Deposit</label>
          <input
            type="number"
            value={settings.limits.minDepositAmount}
            onChange={(e) => handleSettingChange('limits', 'minDepositAmount', parseInt(e.target.value))}
          />
          <span className="setting-hint">{formatCurrency(settings.limits.minDepositAmount)}</span>
        </div>
        <div className="setting-group">
          <label>Maksimal Deposit</label>
          <input
            type="number"
            value={settings.limits.maxDepositAmount}
            onChange={(e) => handleSettingChange('limits', 'maxDepositAmount', parseInt(e.target.value))}
          />
          <span className="setting-hint">{formatCurrency(settings.limits.maxDepositAmount)}</span>
        </div>
      </div>
    </div>
  );

  const renderFeeSettings = () => (
    <div className="settings-content">
      <h3>Pengaturan Biaya</h3>
      <div className="settings-grid">
        <div className="setting-group">
          <label>Biaya Transfer</label>
          <input
            type="number"
            value={settings.fees.transferFee}
            onChange={(e) => handleSettingChange('fees', 'transferFee', parseInt(e.target.value))}
          />
          <span className="setting-hint">{formatCurrency(settings.fees.transferFee)}</span>
        </div>
        <div className="setting-group">
          <label>Biaya Penarikan</label>
          <input
            type="number"
            value={settings.fees.withdrawalFee}
            onChange={(e) => handleSettingChange('fees', 'withdrawalFee', parseInt(e.target.value))}
          />
          <span className="setting-hint">{formatCurrency(settings.fees.withdrawalFee)}</span>
        </div>
        <div className="setting-group">
          <label>Biaya Admin Bulanan</label>
          <input
            type="number"
            value={settings.fees.monthlyAccountFee}
            onChange={(e) => handleSettingChange('fees', 'monthlyAccountFee', parseInt(e.target.value))}
          />
          <span className="setting-hint">{formatCurrency(settings.fees.monthlyAccountFee)}</span>
        </div>
        <div className="setting-group">
          <label>Biaya Tahunan Kartu Kredit</label>
          <input
            type="number"
            value={settings.fees.creditCardAnnualFee}
            onChange={(e) => handleSettingChange('fees', 'creditCardAnnualFee', parseInt(e.target.value))}
          />
          <span className="setting-hint">{formatCurrency(settings.fees.creditCardAnnualFee)}</span>
        </div>
        <div className="setting-group">
          <label>Biaya Proses Pinjaman</label>
          <input
            type="number"
            value={settings.fees.loanProcessingFee}
            onChange={(e) => handleSettingChange('fees', 'loanProcessingFee', parseInt(e.target.value))}
          />
          <span className="setting-hint">{formatCurrency(settings.fees.loanProcessingFee)}</span>
        </div>
        <div className="setting-group">
          <label>Biaya Pencairan Deposito Dini</label>
          <input
            type="number"
            value={settings.fees.depositEarlyWithdrawalFee}
            onChange={(e) => handleSettingChange('fees', 'depositEarlyWithdrawalFee', parseInt(e.target.value))}
          />
          <span className="setting-hint">{formatCurrency(settings.fees.depositEarlyWithdrawalFee)}</span>
        </div>
      </div>
    </div>
  );

  const renderSettingsContent = () => {
    switch (activeTab) {
      case 'general':
        return renderGeneralSettings();
      case 'security':
        return renderSecuritySettings();
      case 'notifications':
        return renderNotificationSettings();
      case 'limits':
        return renderLimitSettings();
      case 'fees':
        return renderFeeSettings();
      default:
        return renderGeneralSettings();
    }
  };

  return (
    <div className="page-container">
      <div className="page-header">
        <h1>Pengaturan Sistem</h1>
        <p>Kelola konfigurasi dan pengaturan bank</p>
      </div>

      <div className="settings-layout">
        <div className="settings-tabs">
          <div className="tab-list">
            {tabs.map((tab) => (
              <button
                key={tab.id}
                className={`tab-item ${activeTab === tab.id ? 'active' : ''}`}
                onClick={() => setActiveTab(tab.id)}
              >
                <span className="tab-icon">{tab.icon}</span>
                <span className="tab-name">{tab.name}</span>
              </button>
            ))}
          </div>
        </div>

        <div className="settings-main">
          {renderSettingsContent()}
          
          <div className="settings-actions">
            <button onClick={handleSaveSettings} className="btn btn-primary">
              💾 Simpan Pengaturan
            </button>
            <button className="btn btn-secondary">
              🔄 Reset ke Default
            </button>
          </div>
        </div>
      </div>
    </div>
  );
};

export default SettingsPage;
