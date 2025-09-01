import { Router } from 'express';
import * as ctrl from '../controllers/cita.controller.js';
const router = Router();

router.get('/', ctrl.listar); // filtros: medicoId, pacienteId, fecha
router.post('/', ctrl.crear);
router.get('/appointments-by-doctor-date', ctrl.getAppointmentsByDoctorAndDate);
router.get('/get-appointments', ctrl.obtenerCitas);
router.get('/:id', ctrl.obtener);
router.put('/:id', ctrl.actualizar);
router.delete('/:id', ctrl.eliminar);

export default router;