import { useState } from "react";
import styles from './Patiens.module.css';
import { useGetAppointment } from '../../hooks/useGetAppointment';

import Table from "./component/Table";

function Patients(){
    const medicoId = JSON.parse(localStorage.getItem('medico')).id
    const [patient, setPatient] = useState(null);
    const { patients, isLoading, error } = useGetAppointment(medicoId, patient);
    const [isActive, setIsActive] = useState(false);

    console.log(patients);

    return (
        <>
            <h2>Pacientes</h2>
            <input type="text" placeholder="Carlos Zambrano" value={patient} onChange={(e) => setPatient(e.target.value)} className={styles.search} />
            <Table appointments={patients} />
            <div className={styles.buttonContainer}>
                <button onClick={() => setIsActive(true)} className={styles.button} >Ver todos los pacientes</button>
            </div>
            {isActive && (
                <div className={styles.allAppointmentsContainer}>
                    <div className={styles.mainTableContainer}>
                        <div className={styles.contentContainer}>
                            <div className={styles.titleContainer}>
                                <h3>Agenda de pacientes</h3>
                                <span onClick={() => setIsActive(false)} className={styles.close} >X</span>
                            </div>
                            <input type="text" placeholder="Carlos Zambrano" value={patient} onChange={(e) => setPatient(e.target.value)} className={styles.search} />
                            <div className={styles.tableContainer}>
                                <Table appointments={patients} firts={false} />
                            </div>
                        </div>
                    </div>
                </div>
            )}
        </>
    )
}

export default Patients;