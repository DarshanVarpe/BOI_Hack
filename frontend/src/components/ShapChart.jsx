// frontend/src/components/ShapChart.jsx
import React from 'react';
import {
  Chart as ChartJS,
  CategoryScale,
  LinearScale,
  BarElement,
  Title,
  Tooltip,
} from 'chart.js';
import { Bar } from 'react-chartjs-2';

ChartJS.register(
  CategoryScale,
  LinearScale,
  BarElement,
  Title,
  Tooltip
);

export default function ShapChart({ shapData }) {
  const labels = shapData.map(d => d.feature);
  const dataValues = shapData.map(d => parseFloat(d.value));
  
  const backgroundColors = dataValues.map(v => v > 0 ? 'rgba(239, 68, 68, 0.8)' : 'rgba(16, 185, 129, 0.8)');
  const borderColors = dataValues.map(v => v > 0 ? 'rgb(220, 38, 38)' : 'rgb(5, 150, 105)');

  const data = {
    labels,
    datasets: [
      {
        label: 'SHAP Value (Impact on Risk)',
        data: dataValues,
        backgroundColor: backgroundColors,
        borderColor: borderColors,
        borderWidth: 1,
        barThickness: 12,
      },
    ],
  };

  const options = {
    indexAxis: 'y',
    responsive: true,
    maintainAspectRatio: false,
    plugins: {
      legend: {
        display: false,
      },
      tooltip: {
        callbacks: {
          label: (context) => {
            const val = context.raw;
            return ` ${val > 0 ? '+' : ''}${val} impact on fraud prob.`;
          }
        }
      }
    },
    scales: {
      x: {
        grid: {
          color: '#e2e8f0',
          drawBorder: false,
        },
        ticks: {
          font: { size: 10 },
          color: '#64748b'
        }
      },
      y: {
        grid: {
          display: false,
        },
        ticks: {
          font: { size: 10 },
          color: '#334155'
        }
      }
    }
  };

  return (
    <div style={{ height: '100%', width: '100%', minHeight: '150px' }}>
      <Bar data={data} options={options} />
    </div>
  );
}
