import styles from './GraphContainer.module.css';
import LineGraph from '../../../LineGraph';
import PieGraph from '../../../PieGraph';
import { startTransition, use, useState } from 'react';
import { getDate } from '../../../../utils/getDate';
import { formatedDate } from '../../../../utils/formatedDate';
import { useGetAppointmentsCount } from '../../../../hooks/useGetAppointmentsCount';
import { useGetDiseases } from '../../../../hooks/useGetDiseases';
import { getMonthRange } from '../../../../utils/getMonthRange';
import FilterByMonth from '../../../FilterByMonth';

function GraphContainer(){
    const [startMonth, setStartMonth] = useState('2025-03');
    const [endMonth, setEndMonth] = useState('2025-07');
    const [startMonthPie, setStartMonthPie] = useState('2025-03');
    const [endMonthPie, setEndMonthPie] = useState('2025-07');
    const { count, isLoading, error } = useGetAppointmentsCount(startMonth, endMonth);
    const { topDiseases, isLoadingDiseases, errorDiseases } = useGetDiseases(startMonthPie, endMonthPie);
    const months = getMonthRange(startMonth, endMonth);

    console.log(topDiseases);

    const handleChangeStartMonth = (e) => {
        const date = e.target.value;
        setStartMonth(date);
        const { year, month } = formatedDate(date);
        setEndMonth(getDate(year, month));
    }

    const handleChangeEndMonth = (e) => {
        const date = e.target.value;
        setEndMonth(date);
        const { year, month } = formatedDate(date);
        setStartMonth(getDate(year, month, false));
    }

    const handleChangeStartMonthPie = (e) => {
        const date = e.target.value;
        setStartMonthPie(date);
        const { year, month } = formatedDate(date);
        setEndMonthPie(getDate(year, month));
    }

    const handleChangeEndMonthPie = (e) => {
        const date = e.target.value;
        setEndMonthPie(date);
        const { year, month } = formatedDate(date);
        setStartMonthPie(getDate(year, month, false));
    }

    return (
        <section className={styles.graphContainer}>
            <article className={styles.graphItem}>
                <h4>Consultas</h4>
                <div className={styles.filterContainer}>
                    <div className={styles.filterItem}>
                        <p>De:</p>
                        <input type='month' value={startMonth} onChange={handleChangeStartMonth} />
                    </div>
                    <div className={styles.filterItem}>
                        <p>Hasta:</p>
                        <input type='month' value={endMonth} onChange={handleChangeEndMonth} />
                    </div>
                </div>
                <div className={styles.graph}>
                    { count ? <LineGraph months={months} values={count} /> : <p>Sin valores</p>}
                </div>
            </article>
            <article className={styles.graphItem}>
                <h4>Enfermedades más comunes</h4>
                <FilterByMonth startMonth={startMonthPie} endMonth={endMonthPie} onStartChange={handleChangeStartMonthPie} onEndChange={handleChangeEndMonthPie} />
                <div className={styles.graph}>
                    { topDiseases ? <PieGraph diseases={topDiseases} /> : <p>Sin valores</p>}
                </div>
            </article>
        </section>
    );
}

export default GraphContainer;