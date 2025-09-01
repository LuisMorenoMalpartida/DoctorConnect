import Navbar from "../../components/Navbar";
import styles from './Patients.module.css';
import Patients from "../../components/Patients";

function PatientsView(){
    return (
        <section className={styles.contentContainer}>
            <Navbar />
            <main className={styles.mainContainer}>
                <Patients />
            </main>
        </section>
    );
}

export default PatientsView;