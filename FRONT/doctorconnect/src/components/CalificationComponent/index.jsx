import React, { useState } from "react";
import styles from './Calification.module.css';
import doctorImage from '../../assets/images.jpeg';

function App() {
  const [rating, setRating] = useState(0);

  return (
    <div className={styles.container}>
      <div className={styles.content}>
        <h1 className={styles.heading1}>Bienvenido, Jhon</h1>
        <p className={styles.paragraph}>
          Queremos saber tu nivel de satisfacción hacia la atención que recibiste en nuestra clínica
        </p>
        
        <div className={styles.detailsImageWrapper}>
          <div className={styles.detailsCard}>
            <strong>Detalle de tu consulta:</strong>
            <p><b>Doctor:</b> John Smit</p>
            <p><b>Motivo:</b> Consulta</p>
            <p><b>Fecha:</b> 07/07/2025</p>
            <p><b>Hora:</b> 09:45 am</p>
            <p><b>Diagnóstico:</b> Migraña</p>
          </div>
          
          <div className={styles.imageContainer}>
            <img
              src={doctorImage}
              alt="Doctor escribiendo en tableta"
            />
          </div>
        </div>

        <h2 className={styles.heading2}>Calificación</h2>
        <div className={styles.stars}>
          {[1, 2, 3, 4, 5].map((star) => (
            <span
              key={star}
              className={`${styles.star} ${star <= rating ? styles.filled : ''}`}
              onClick={() => setRating(star)}
              role="button"
              tabIndex={0}
              onKeyPress={(e) => { if (e.key === "Enter") setRating(star); }}
            >
              ★
            </span>
          ))}
        </div>

        <p className={styles.paragraph}>Por favor califica tu experiencia.</p>

        <button
          className={styles.sendButton}
          disabled={rating === 0}
          onClick={() => {
            alert(`Gracias por calificar con ${rating} estrella${rating > 1 ? 's' : ''}!`);
            setRating(0);
          }}
        >
          Enviar
        </button>
      </div>
    </div>
  );
}

export default App;

