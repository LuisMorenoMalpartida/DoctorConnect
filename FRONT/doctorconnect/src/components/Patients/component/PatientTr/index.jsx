import styles from './PatientTr.module.css';
import { formatDateToDDMMYYYY } from '../../../../utils/getFormatedDDMMYYYY';
import { getFormattedDate } from '../../../../utils/getFormattedDate';

function PatientTr({ patient }){
    console.log(patient);

    return (
        <tr className={styles.tr}>
            <td className={styles.td}>{patient.paciente.nombre}</td>
            <td className={styles.td}>{patient.paciente.edad}</td>
            <td className={styles.td}>{patient.diagnostico ? patient.diagnostico : 'Sin diagnóstico'}</td>
            <td className={styles.td}>{formatDateToDDMMYYYY(new Date(patient.fecha))} {patient.hora}</td>
        </tr>
    );
}

export default PatientTr;