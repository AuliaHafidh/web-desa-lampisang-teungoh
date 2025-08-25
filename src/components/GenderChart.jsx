import { Doughnut } from 'react-chartjs-2';
import { Chart as ChartJS, ArcElement, Tooltip, Legend } from 'chart.js';
import './ChartSection.css';
import { Demografi } from '../pages/DataPenduduk';

ChartJS.register(ArcElement, Tooltip, Legend);

export const GenderChart = () => {
  const data = {
    labels: ['Laki-laki', 'Perempuan'],
    datasets: [{
      label: 'Jenis Kelamin',
      data: [200,250],
      backgroundColor: ['#42a5f5', '#ef5350'],
    }],
  };

  const options = {
    cutout: '60%',
    plugins: { legend: { position: 'bottom' } },
  };

  return (
    <div className="chart-box">
      <h3 className="chart-title">Jenis Kelamin</h3>
      <Doughnut data={data} options={options} />
    </div>
  );
};
