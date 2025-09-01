import { useState } from 'react';
import styles from './Form.module.css';
import { useNavigate } from 'react-router-dom';
import { Link } from 'react-router-dom';

function Form(){
    const navigate = useNavigate();
    const [email, setEmail] = useState('');
    const [password, setPassword] = useState('');

    const handleSubmit = async (e) => {
        e.preventDefault();
        const data = {
            email: email,
            password: password,
        };

        try {
            const response = await fetch('http://localhost:4000/api/auth/login-password', {
                method: 'POST', 
                headers: {
                    'Content-Type': 'application/json',
                }, 
                body: JSON.stringify(data),
            });

            if (!response.ok){
                throw new Error('Error en la solicitud');
            }

            const result = await response.json();
            localStorage.setItem("token", result.token);
            localStorage.setItem("medico", JSON.stringify(result.medico))
            console.log(result);
            navigate('/', { replace: true });
        } catch (e) {
            console.log('Error en la solicitud: ', e);
        }
    }
 
    return (
        <div className={styles.formContainer}>
            <h2 className={styles.title}>Bienvenido de nuevo</h2>
            <p className={styles.description}>Inicia sesión en tu cuenta</p>
            <form onSubmit={handleSubmit} className={styles.form}>
                <label className={styles.label}>
                    Correo electrónico
                    <input type='email' value={email} onChange={(e) => setEmail(e.target.value)} className={styles.input} />
                </label>
                <label className={styles.label}>
                    Contraseña
                    <input type='password' value={password} onChange={(e) => setPassword(e.target.value)} className={styles.input} />
                </label>
                <button className={styles.button}>Inicia sesión</button>
                <Link to="/log-in-face">
                    Por reconocimiento facial
                </Link>
            </form>
        </div> 
    );  
}

export default Form;