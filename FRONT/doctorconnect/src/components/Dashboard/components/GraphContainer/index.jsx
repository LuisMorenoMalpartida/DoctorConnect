import styles from './GraphContainer.module.css';
import LineGraph from '../../../LineGraph';
import PieGraph from '../../../PieGraph';
import { useState } from 'react';
import { getDate } from '../../../../utils/getDate';
import { formatedDate } from '../../../../utils/formatedDate';

function GraphContainer(){
    const [startMonth, setStartMonth] = useState('');
    const [endMonth, setEndMonth] = useState('');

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
                    <LineGraph />
                </div>
            </article>
            <article className={styles.graphItem}>
                <h4>Enfermedades más comunes</h4>
                <div className={styles.graph}>
                    <PieGraph />
                </div>
            </article>
        </section>
    );
}

export default GraphContainer;