import CitaComponent from "../../components/CitaComponent";
import Navbar from "../../components/Navbar";
import styles from './Citas.module.css';

function Citas(){
    return (
        <section className={styles.contentContainer}>
            <Navbar />
            <main className={styles.mainContainer}>
                <CitaComponent />
            </main>
        </section>
    );
}

export default Citas;