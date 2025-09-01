import styles from './FilterByMonth.module.css';

function FilterByMonth({ startMonth, endMonth ,onStartChange, onEndChange }){
    return (
        <div className={styles.filterContainer}>
            <div className={styles.filterItem}>
                <p>De:</p>
                <input type='month' value={startMonth} onChange={onStartChange} />
            </div>
            <div className={styles.filterItem}>
                <p>Hasta:</p>
                <input type='month' value={endMonth} onChange={onEndChange} />
            </div>
        </div>
    );
}

export default FilterByMonth;