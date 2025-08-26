import Navbar from "../../components/Navbar";
import styles from './DashboardView.module.css';
import Dashboard from "../../components/Dashboard";

function DashboardView(){
    return (
        <section className={styles.contentContainer}>
            <Navbar />
            <main className={styles.mainContainer}>
                <Dashboard />
            </main>
        </section>
    );
}

export default DashboardView;