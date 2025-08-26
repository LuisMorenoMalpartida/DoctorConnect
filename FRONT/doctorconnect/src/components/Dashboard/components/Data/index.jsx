import styles from './Data.module.css';

function Data({number, description}){
    return (
        <div className={styles.dataContainer}>
            <span>{number}</span>
            <p>{description}</p>
        </div>
    );
}

export default Data;
