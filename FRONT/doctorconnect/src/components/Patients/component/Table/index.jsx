import styles from './Table.module.css';
import PatientTr from '../PatientTr';

function Table({ appointments, firts=true }){
    return (
        <table className={styles.table}>
            <colgroup>
                <col style={{ width: "20%"}} />
                <col style={{ width: "10%"}} />
                <col style={{ width: "30%"}} />
                <col style={{ width: "30%"}} />
            </colgroup>
            <thead>
                <tr className={styles.tr}>
                    <th className={styles.th}>Nombre</th>
                    <th className={styles.th}>Edad</th>
                    <th className={styles.th}>Diagnóstico</th>
                    <th className={styles.th}>Próxima cita</th>
                </tr>
            </thead>
            <tbody>
                {appointments && (firts ? (
                    appointments.map((p, i)  => {
                        if (i < 4) {
                            return <PatientTr key={p.nombre} patient={p} />
                        }
                    })
                ) : appointments.map((p, i)  => <PatientTr key={p.nombre} patient={p} />) 
                )}
            </tbody>
        </table>
    );
}

export default Table;