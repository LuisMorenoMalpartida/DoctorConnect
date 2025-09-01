import Form from "../../components/Form";
import styles from './LoginView.module.css';

function LoginView(){
    return (
        <div className={styles.container}>
            <Form />
        </div>
    );  
}

export default LoginView;