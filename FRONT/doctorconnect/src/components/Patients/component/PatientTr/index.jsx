import styles from './PatientTr.module.css';
import { formatDateToDDMMYYYY } from '../../../../utils/getFormatedDDMMYYYY';
import { getFormattedDate } from '../../../../utils/getFormattedDate';

function PatientTr({ patient }){
    return (
        <tr className={styles.tr}>
            <td className={styles.td}>{patient.paciente.nombre}</td>
            <td className={styles.td}>{19}</td>
            <td className={styles.td}>{patient.diagnostico}</td>
            <td className={styles.td}>{formatDateToDDMMYYYY(new Date(patient.fecha))} {patient.hora}</td>
        </tr>
    );
}

export default PatientTr;