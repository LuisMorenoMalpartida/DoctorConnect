import { Chart as ChartJS, CategoryScale, LinearScale, PointElement, LineElement, Title, Tooltip, Legend, plugins } from 'chart.js';
import { Line } from 'react-chartjs-2';
import styles from './LineGraph.module.css';

ChartJS.register(CategoryScale, LinearScale, PointElement, LineElement, Title, Tooltip, Legend);

const data = {
  labels: ['Enero', 'Febrero', 'Marzo', 'Abril', 'Mayo'],
  datasets: [
    {
      data: [50, 75, 60, 90, 100],
      borderColor: '#1a1d2e',
      tension: 0.4,
      fill: false,
      pointBackgroundColor: '#fff',
      pointRadius: 4,
    },
  ],
};

const options = {
  responsive: true,
  plugins: {
    legend: {
        display: false,
    },
  },
  scales: {
    y: {
      beginAtZero: true,
      ticks: {
        color: '#1a1d2e'
      },
    },
    x: {
      ticks: {
        color: '#1a1d2e',
      },
    }
  },
};

function LineGraph(){
    return <Line data={data} options={options} />;
}

export default LineGraph;