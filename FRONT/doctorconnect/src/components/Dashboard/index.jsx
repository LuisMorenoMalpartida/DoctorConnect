import styles from './Dashboard.module.css';
import Data from './components/Data';
import GraphContainer from './components/GraphContainer';
import { Link } from 'react-router-dom';

const dates = [
    {number: 25, description: 'Pacientes activos'},
    {number: 12, description: 'Citas este mes'},
    {number: 2, description: 'Próximas citas'}
]

function Dashboard(){
    return (
        <>
            <h2 className={styles.title}>Dashboard</h2>
            <h3>Bienvenido, Dr. Smith</h3>
            <div className={styles.datesContainer}>
                {dates.map(date => <Data key={date.number} number={date.number} description={date.description} />)}
            </div>
            <GraphContainer />
            <div className={styles.appointmentsContainer}>
                <h4>Próximas citas</h4>
                <div className={styles.appointmentsDate}>
                    <p>María Lopez</p>
                    <div className={styles.date}>
                        <span>14/05</span>
                        <span>8:00 AM</span>
                    </div>
                </div>
                <Link to='/patients'>Ver todos los pacientes</Link>
            </div>
        </>
    );
}

export default Dashboard;