import { useState } from 'react';
import styles from './Navbar.module.css';
import { BriefcaseMedical, LayoutDashboard, Users, CalendarDays, ChartBar, LogOut } from 'lucide-react';
import { Link } from 'react-router-dom';

function Navbar(){
    const [navIsActive, setNavIsActive] = useState(false);

    const handleClickSignOut = () => {
        localStorage.removeItem('token');
        localStorage.removeItem('medico');
    }

    return(
        <div className={styles.containerNav}>
            <div className={styles.titleContainer}>
                <BriefcaseMedical color='#6c63ff' size={40} />
                <h1>DoctorConnect</h1>
            </div>
            <div className={styles.menuContainer} onClick={() => setNavIsActive(!navIsActive)}>
                <span className={styles.menuItem}></span>
                <span className={styles.menuItem}></span>
                <span className={styles.menuItem}></span>
            </div>
            <nav className={`${styles.nav} ${navIsActive ? styles.active : ''}`}>
                <ul className={styles.navList}>
                    <li className={styles.navListItem}>
                        <Link to="/">
                            <LayoutDashboard color="#1a1d2e" />
                            Dashboard
                        </Link>
                    </li>
                    <li className={styles.navListItem}>
                        <Link to="/patients">
                            <Users color="#1a1d2e" />
                            Pacientes
                        </Link>
                    </li>
                    <li className={styles.navListItem}>
                        <Link to="/appointments">
                            <CalendarDays color="#1a1d2e" />
                            Citas
                        </Link>
                    </li>
                    <li className={styles.navListItem}>
                        <Link to="/">
                            <ChartBar color="#1a1d2e" />
                            Estadísticas
                        </Link>
                    </li>
                    <li className={styles.navListItem} onClick={handleClickSignOut}>
                        <Link to="/log-in">
                            <LogOut color="#1a1d2e" />
                            Cerrar sesión
                        </Link>
                    </li>
                </ul>
            </nav>
        </div>
    );
}

export default Navbar;