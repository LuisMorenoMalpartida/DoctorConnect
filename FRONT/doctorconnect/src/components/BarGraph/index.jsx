import { Bar } from 'react-chartjs-2';
import { Chart as ChartJS, BarElement, CategoryScale, LinearScale, Title, Tooltip, Legend } from 'chart.js';

ChartJS.register(BarElement, CategoryScale, LinearScale, Title, Tooltip, Legend);

function BarGraph({ patientsByWeek }){
    const values = patientsByWeek.map(p => p.count);

    const data = {
        labels: ['Semana 1', 'Semana 2', 'Semana 3', 'Semana 4'],
        datasets: [
            {
                label: '# Pacientes',
                data: values,
                backgroundColor: '#6c63ff',
                borderColor: 'rgba(75, 192, 192, 1)',
                borderWidth: 1
            }
        ]
    }

    const options = {
        responsive: true,
        plugins: {
            legend: { position: 'top' },
            title: { display: true, text: 'Pacientes por semana'}, 
            datalabels: {
            display: true,
            color: '#fff',
            font: {
                size: 16,
                weigth: 'bold',
            }
            }
        },
        scales: {
            y: { beginAtZero: true }
        }
    }

    return <Bar data={data} options={options} />
}

export default BarGraph;