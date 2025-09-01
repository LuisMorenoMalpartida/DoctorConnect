import { useState } from 'react';
import styles from './CitaComponent.module.css';
import CalendarComponent from './components/CalendarComponent'
import PatientList from './components/PatientList';
import { getFullDate } from '../../utils/getFullDate';
import { formatDateToYYYYMMDD } from '../../utils/getFormatedYYYYMMDD';
import { formatDateToYYYYMM } from '../../utils/getFormatedYYYYMM';

function CitaComponent(){
    const medicoId = JSON.parse(localStorage.getItem('medico')).id
    const [date, setDate] = useState(new Date());
    const [formatedDate, setFormatedDate] = useState(formatDateToYYYYMMDD(date));
    const [yearAndMonth, setYearAndMonth] = useState(formatDateToYYYYMM(date));

    const handleChangeDate = (date) => {
        setDate(date);
        setFormatedDate(formatDateToYYYYMMDD(date));
        setYearAndMonth(formatDateToYYYYMM(date));
    }

    return (
        <>
            <h2>Citas</h2>
            <div className={styles.citaContainer}>
                <div>
                    <CalendarComponent onChange={handleChangeDate} date={date} yearAndMonth={yearAndMonth} medicoId={medicoId} />
                </div>
                <div>
                    <PatientList date={formatedDate} medicoId={medicoId} />
                </div>
            </div>
        </>
    );
}

export default CitaComponent;