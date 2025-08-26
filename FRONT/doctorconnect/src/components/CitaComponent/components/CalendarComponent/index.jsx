import styles from './CalendarComponent.module.css';
import 'react-calendar/dist/Calendar.css';
import Calendar from 'react-calendar';
import BarGraph from '../../../BarGraph';
import { getFullDate } from '../../../../utils/getFullDate';

function CalendarComponent({onChange, date}){
    const { completedDate, monthAndYear } = getFullDate(date);

    return (
        <>
            <h3>Calendar</h3>
            <div>
                <Calendar onChange={onChange} value={date} />
            </div>
            <BarGraph />
        </>
    );
}

export default CalendarComponent;