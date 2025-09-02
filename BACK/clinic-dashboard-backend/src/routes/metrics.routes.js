import { Router } from 'express';
import * as ctrl from '../controllers/metrics.controller.js';
const router = Router();

router.get('/appointments', ctrl.appointmentsLastMonths); // ?months=5
router.get('/top-diseases', ctrl.topDiseasesLastMonths); // ?months=5
router.get('/doctor/:medicoId/pacientes', ctrl.doctorPatientsTable);
router.get('/appointments-by-range', ctrl.appointmentsByRange);
router.get('/get-top-diseases', ctrl.getTopEnfermedades);
router.get('/doctor/:medicoId/patients-by-week-all', ctrl.doctorPatientsByWeekAll);
router.get('/doctor/:medicoId/appointments', ctrl.doctorAppointmentsByDay); // ?date=YYYY-MM-DD 
router.get('/doctor/:medicoId/patients-by-week', ctrl.doctorPatientsByWeek); // ?month=YYYY-MM
router.get('/citas-mes/:medicoId', ctrl.getCitasPorDoctorEnMesActual);
router.get('/get-appointments-today/:medicoId', ctrl.doctorAppointmentsToday);

export default router;