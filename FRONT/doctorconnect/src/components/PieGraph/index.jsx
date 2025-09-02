import { Chart as ChartJS, ArcElement, Tooltip, Legend } from 'chart.js';
import { Pie } from 'react-chartjs-2';
import styles from './PieGraph.module.css';

ChartJS.register(ArcElement, Tooltip, Legend);



const options = {
  responsive: true,
  plugins: {
    legend: {
      display: false,
    },
    tooltip: {
      enabled: true,
    },
    datalabels: {
      display: true,
      color: '#000',
      font: {
        size: 16,
        weigth: 'bold',
      }
    }
  },
};

function PieGraph({ diseases }){
  const labels = diseases.map(d => d._id);
  const diseasesData = diseases.map(d => d.cantidad);

  const data = {
    labels: labels,
    datasets: [
      {
        label: 'Colores favoritos',
        data: diseasesData,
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

  return (
    <div className={styles.diseasesContainer}>
      <div className={styles.graphContainer}>
        <Pie data={data} options={options} />
      </div>
      <div className={styles.diseasesListContainer}>
        <ul className={styles.diseasesList}>
          {diseases.map((d, id) => (
            <li className={styles.diseaseItem} key={id}>{d._id}</li>
          ))}
        </ul>
      </div>
    </div>
  )
}

export default PieGraph;