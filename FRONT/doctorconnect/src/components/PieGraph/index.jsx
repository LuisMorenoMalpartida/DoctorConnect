import { Chart as ChartJS, ArcElement, Tooltip, Legend } from 'chart.js';
import { Pie } from 'react-chartjs-2';

ChartJS.register(ArcElement, Tooltip, Legend);

const data = {
  labels: ['Rojo', 'Azul', 'Amarillo'],
  datasets: [
    {
      label: 'Colores favoritos',
      data: [12, 19, 7],
      backgroundColor: [
        '#4b4e69',   // Rojo
        '#eaeaea',   // Azul
        '#6c63ff',   // Amarillo
      ],
      borderColor: [
        '#4b4e69',
        '#eaeaea',
        '#6c63ff',
      ],
      borderWidth: 1,
    },
  ],
};

const options = {
  responsive: true,
  plugins: {
    legend: {
      display: false,
    },
    tooltip: {
      enabled: true,
    },
  },
};

function PieGraph(){
    return <Pie data={data} options={options} />;
}

export default PieGraph;