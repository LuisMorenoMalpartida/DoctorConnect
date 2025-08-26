import styles from './Calification.module.css';
import Navbar from '../../components/Navbar';
import CalificationComponent from '../../components/CalificationComponent';

function Calification(){
    return (
        <section className={styles.contentContainer}>
            <Navbar />
            <main className={styles.mainContainer}>
                <CalificationComponent />
            </main>
        </section>
    );
}

export default Calification;