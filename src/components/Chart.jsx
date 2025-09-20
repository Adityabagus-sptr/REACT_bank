import React from 'react';
import './Chart.css';

const Chart = ({ title, type = 'line' }) => {
  // Mock data untuk chart
  const chartData = {
    line: {
      labels: ['Jan', 'Feb', 'Mar', 'Apr', 'Mei', 'Jun'],
      datasets: [
        {
          label: 'Transaksi',
          data: [65, 59, 80, 81, 56, 55],
          color: '#3498db'
        },
        {
          label: 'Deposito',
          data: [28, 48, 40, 19, 86, 27],
          color: '#27ae60'
        }
      ]
    },
    bar: {
      labels: ['Senin', 'Selasa', 'Rabu', 'Kamis', 'Jumat', 'Sabtu', 'Minggu'],
      datasets: [
        {
          label: 'Volume Transaksi',
          data: [120, 190, 300, 500, 200, 300, 450],
          color: '#e74c3c'
        }
      ]
    }
  };

  const data = chartData[type] || chartData.line;
  const maxValue = Math.max(...data.datasets[0].data);

  return (
    <div className="chart-container">
      <div className="chart-header">
        <h3>{title}</h3>
        <div className="chart-controls">
          <button className="chart-btn active">7 Hari</button>
          <button className="chart-btn">30 Hari</button>
          <button className="chart-btn">1 Tahun</button>
        </div>
      </div>
      
      <div className="chart-content">
        {type === 'line' ? (
          <div className="line-chart">
            <div className="chart-grid">
              {data.labels.map((label, index) => (
                <div key={index} className="grid-line">
                  <div className="grid-label">{label}</div>
                </div>
              ))}
            </div>
            
            <div className="chart-area">
              {data.datasets.map((dataset, datasetIndex) => (
                <div key={datasetIndex} className="dataset">
                  <div className="line-path">
                    {dataset.data.map((value, index) => {
                      const x = (index / (dataset.data.length - 1)) * 100;
                      const y = 100 - (value / maxValue) * 100;
                      return (
                        <div
                          key={index}
                          className="data-point"
                          style={{
                            left: `${x}%`,
                            top: `${y}%`,
                            backgroundColor: dataset.color
                          }}
                        >
                          <div className="point-tooltip">
                            {value}
                          </div>
                        </div>
                      );
                    })}
                  </div>
                </div>
              ))}
            </div>
          </div>
        ) : (
          <div className="bar-chart">
            <div className="chart-grid">
              {data.labels.map((label, index) => (
                <div key={index} className="grid-line">
                  <div className="grid-label">{label}</div>
                </div>
              ))}
            </div>
            
            <div className="chart-area">
              {data.datasets[0].data.map((value, index) => {
                const height = (value / maxValue) * 100;
                return (
                  <div key={index} className="bar-container">
                    <div
                      className="bar"
                      style={{
                        height: `${height}%`,
                        backgroundColor: data.datasets[0].color
                      }}
                    >
                      <div className="bar-tooltip">
                        {value}
                      </div>
                    </div>
                  </div>
                );
              })}
            </div>
          </div>
        )}
      </div>
      
      <div className="chart-legend">
        {data.datasets.map((dataset, index) => (
          <div key={index} className="legend-item">
            <div 
              className="legend-color" 
              style={{ backgroundColor: dataset.color }}
            ></div>
            <span className="legend-label">{dataset.label}</span>
          </div>
        ))}
      </div>
    </div>
  );
};

export default Chart;
