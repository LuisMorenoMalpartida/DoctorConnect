import React from 'react';
import styles from './Resenas.module.css';

const ResenasView = () => {
  const doctores = [
    { name: "Dr. John Smit", specialty: "Neurología", rating: 4.2, totalReviews: 86 },
    { name: "Dr. Emily Deadline", specialty: "Pediatría", rating: 4.0, totalReviews: 132 },
    { name: "Dr. Robert Moore", specialty: "Cardiología", rating: 4.7, totalReviews: 119 },
    { name: "Dr. Anna Lis", specialty: "Dermatología", rating: 4.5, totalReviews: 250 },
    { name: "Dr. Julia Reyes", specialty: "Ginecología", rating: 4.3, totalReviews: 101 },
    { name: "Dr. Luis Torres", specialty: "Oftalmología", rating: 4.6, totalReviews: 75 },
    { name: "Dr. Karen Perez", specialty: "Psiquiatría", rating: 4.8, totalReviews: 143 },
    { name: "Dr. David León", specialty: "Endocrinología", rating: 4.4, totalReviews: 99 },
  ];

  return (
    <div className={styles.container}>
      <h1 className={styles.title}>Calificaciones de nuestros doctores</h1>
      <p className={styles.subtitle}>
        Aquí puedes ver el puntaje promedio que los pacientes dieron a cada médico.
      </p>

      <div className={styles.grid}>
        {doctores.map((doctor, idx) => {
          const fullStars = Math.floor(doctor.rating);
          const emptyStars = 5 - fullStars;

          return (
            <div className={styles.card} key={idx}>
              <h3 className={styles.name}>{doctor.name}</h3>
              <p className={styles.specialty}>{doctor.specialty}</p>
              <div className={styles.stars}>
                {Array(fullStars).fill().map((_, i) => (
                  <span key={`full-${i}`} className={styles.fullStar}>★</span>
                ))}
                {Array(emptyStars).fill().map((_, i) => (
                  <span key={`empty-${i}`} className={styles.emptyStar}>☆</span>
                ))}
              </div>
              <p className={styles.rating}>Promedio: {doctor.rating} / 5</p>
              <p className={styles.reviews}>{doctor.totalReviews} reseñas</p>
            </div>
          );
        })}
      </div>
    </div>
  );
};

export default ResenasView;




