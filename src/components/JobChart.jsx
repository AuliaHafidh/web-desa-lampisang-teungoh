import { Doughnut } from 'react-chartjs-2';
import { Chart as ChartJS, ArcElement, Tooltip, Legend } from 'chart.js';
import './ChartSection.css';

ChartJS.register(ArcElement, Tooltip, Legend);

export const JobChart = () => {
  const data = {
    labels: ['Petani', 'Peternak'],
    datasets: [{
      label: 'Pekerjaan',
      data: [45, 30],
      backgroundColor: ['#8bc34a', '#ffb74d', '#7986cb'],
    }],
  };

  const options = {
    cutout: '60%',
    plugins: { legend: { position: 'bottom' } },
  };

  return (
    <div className="chart-box">
      <h3 className="chart-title">Pekerjaan Utama</h3>
      <Doughnut data={data} options={options} />
    </div>
  );
};
