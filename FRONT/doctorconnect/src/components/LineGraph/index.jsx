import { Chart as ChartJS, CategoryScale, LinearScale, PointElement, LineElement, Title, Tooltip, Legend, plugins } from 'chart.js';
import { Line } from 'react-chartjs-2';
import styles from './LineGraph.module.css';
import ChartDataLabels from 'chartjs-plugin-datalabels';

ChartJS.register(CategoryScale, LinearScale, PointElement, LineElement, Title, Tooltip, Legend, ChartDataLabels);

const options = {
  responsive: true,
  plugins: {
    legend: {
        display: false,
    },
    datalabels: {
      display: true,
      color: '#1a1d2e',
      font: {
        size: 12,
        weight: 'bold',
      }, 
      align: 'bottom',
    },
    toolpip: {
      enabled: true,
      callbacks: {
        label: function(tooltipItem){
          return `Valor: ${tooltipItem.raw}`;
        }
      }
    }
  },
  scales: {
    y: {
      beginAtZero: false,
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

function LineGraph({months, values}){
  const dataset = values.map(v => v.total);

  const data = {
    labels: months,
    datasets: [
      {
        data: dataset,
        borderColor: '#1a1d2e',
        tension: 0.4,
        fill: false,
        pointBackgroundColor: '#fff',
        pointRadius: 4,
      },
    ],
  };

  return <Line data={data} options={options} />;
}

export default LineGraph;