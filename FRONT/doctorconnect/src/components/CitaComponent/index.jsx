import { useState } from 'react';
import styles from './CitaComponent.module.css';
import CalendarComponent from './components/CalendarComponent'
import PatientList from './components/PatientList';
import { getFullDate } from '../../utils/getFullDate';

function CitaComponent(){
    const [date, setDate] = useState(new Date());

    return (
        <>
            <h2>Citas</h2>
            <div className={styles.citaContainer}>
                <div>
                    <CalendarComponent onChange={setDate} date={date} />
                </div>
                <div>
                    <PatientList />
                </div>
            </div>
        </>
    );
}

export default CitaComponent;