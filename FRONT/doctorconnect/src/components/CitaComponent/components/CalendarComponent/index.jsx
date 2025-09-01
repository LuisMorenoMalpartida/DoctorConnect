import styles from './CalendarComponent.module.css';
import 'react-calendar/dist/Calendar.css';
import Calendar from 'react-calendar';
import BarGraph from '../../../BarGraph';
import { getFullDate } from '../../../../utils/getFullDate';
import { useGetPatientsByWeek } from '../../../../hooks/useGetPatientsByWeek';

function CalendarComponent({onChange, date, yearAndMonth, medicoId}){
    const { patientsByWeek, isLoading, error } = useGetPatientsByWeek(yearAndMonth, '68afb8171ee79a60f04b5cae');

    console.log(patientsByWeek);

    return (
        <>
            <h3>Calendario</h3>
            <div>
                <Calendar onChange={onChange} value={date} />
            </div>
            <div className={styles.barGraphContainer}>
                <h3>Pacientes por semana</h3>
                { patientsByWeek && <BarGraph patientsByWeek={patientsByWeek} />}
            </div>
            
            
        </>
    );
}

export default CalendarComponent;