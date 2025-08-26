import styles from './Patient.module.css';

function Patient({name, hour}){
    return (
        <article className={styles.patientContainer}>
            <span className={styles.profile}></span>
            <div className={styles.patientDetail}>
                <p className={styles.patientName}>{name}</p>
                <span>{hour}</span>
            </div>
            <a>Ver perfil</a>
        </article>
    );
}

export default Patient;