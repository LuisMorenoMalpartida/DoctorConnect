import Navbar from "../../components/Navbar";
import styles from './DashboardView.module.css';
import Dashboard from "../../components/Dashboard";
import { useNavigate } from 'react-router-dom';

function DashboardView(){
    const navigate = useNavigate();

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