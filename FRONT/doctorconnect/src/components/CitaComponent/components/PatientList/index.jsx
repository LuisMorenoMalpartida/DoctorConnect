import Patient from "./components/Patient";
import { useGetAppointmentByDoctor } from "../../../../hooks/useGetAppointmentByDoctor";
import styles from './PatientList.module.css';
import Table from "../../../Patients/component/Table";
import { useState } from "react";

const patients = [
    {name: 'John Doe', hour: '9:00 AM'},
    {name: 'Jane Smith', hour: '10:30 AM'},
    {name: 'Robert Johnson', hour: '11:00 AM'},
    {name: 'Alice Brown', hour: '12:30 AM'},
]

function PatientList({ date, medicoId }){
    const { appointments, isLoading, error } = useGetAppointmentByDoctor(date, medicoId);
    const [isActive, setIsActive] = useState(false);

    if (!appointments) {
        return <p>Cargando la información</p>
    }

    if (isLoading){
        return <p>Cargando...</p>
    }

    return (
        <>
            <h3>Próximas citas</h3>
            { appointments.length > 0 ? (
                <section className={styles.patientContainer}>
                    {appointments.map((p, i) => {
                        if (i < 5) {
                            return <Patient name={p.paciente.nombre} hour={p.hora} />
                        }
                    })}
                </section>
            ) : <p className={styles.paragraph}>No hay citas reservadas para hoy.</p>} 
            <button onClick={() => setIsActive(true)} className={styles.button}>Ver todo</button>
            { isActive && (
                <div className={styles.modalContainer} >
                    <div className={styles.modal}>
                        <div className={styles.contentContainer}>
                            <div className={styles.titleContainer}>
                                <h3>Agenda de citas</h3>
                                <span onClick={() => setIsActive(false)} className={styles.close} >X</span>
                            </div>
                            <div className={styles.tableContainer}>
                                {appointments.length > 0 ? (
                                    appointments.map(p => (
                                    <Patient name={p.paciente.nombre} hour={p.hora} />
                                ))
                                ) : <p>No hay citas reservadas para hoy.</p>}
                            </div>
                        </div>
                    </div>
                </div>
            )}
        </>
    );
}

export default PatientList;