import React from 'react';
import './StatsCard.css';

const StatsCard = ({ title, value, change, icon, color, trend }) => {
  return (
    <div className={`stats-card ${color}`}>
      <div className="stats-header">
        <div className="stats-icon">
          <span>{icon}</span>
        </div>
        <div className="stats-trend">
          <span className={`trend ${trend}`}>
            {trend === 'up' ? '↗️' : trend === 'down' ? '↘️' : '➡️'}
          </span>
          <span className="change">{change}</span>
        </div>
      </div>
      
      <div className="stats-content">
        <h3 className="stats-title">{title}</h3>
        <p className="stats-value">{value}</p>
      </div>
      
      <div className="stats-footer">
        <div className="progress-bar">
          <div className="progress-fill" style={{ width: '75%' }}></div>
        </div>
      </div>
    </div>
  );
};

export default StatsCard;
