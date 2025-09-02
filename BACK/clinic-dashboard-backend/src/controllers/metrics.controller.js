/**
 * src/controllers/metrics.controller.js
 *
 * Controladores para métricas (gráficos y vistas del dashboard).
 * Usa agregaciones sobre la colección Cita y consultas sobre Paciente.
 *
 * Asegúrate de importar este archivo desde tus rutas como:
 * import * as metricsCtrl from '../controllers/metrics.controller.js';
 */

import mongoose from 'mongoose';
import Cita from '../models/Cita.js';
import Paciente from '../models/Paciente.js';
import { Op } from "sequelize";

const toObjectId = (id) => (mongoose.isValidObjectId(id) ? new mongoose.Types.ObjectId(id) : null);

// Utilidades de fecha en UTC
const startOfDayUTC = (d) => new Date(Date.UTC(d.getUTCFullYear(), d.getUTCMonth(), d.getUTCDate()));
const endOfDayUTC = (d) => new Date(Date.UTC(d.getUTCFullYear(), d.getUTCMonth(), d.getUTCDate() + 1));
const startOfMonthUTC = (y, m) => new Date(Date.UTC(y, m, 1));
const endOfMonthUTC = (y, m) => new Date(Date.UTC(y, m + 1, 1));

/**
 * GET /api/metrics/appointments?months=5
 * Devuelve cantidad de citas agrupadas por mes en los últimos `months` meses (por defecto 5).
 * Respuesta: [{ year, month, total }, ...]
 */
export const appointmentsLastMonths = async (req, res) => {
  try {
    const months = Math.max(1, Number(req.query.months || 5));
    const now = new Date();
    // Calcula inicio: primer día del mes (months-1) meses atrás
    const start = startOfMonthUTC(now.getUTCFullYear(), now.getUTCMonth() - (months - 1));

    const data = await Cita.aggregate([
      { $match: { fecha: { $gte: start } } },
      {
        $group: {
          _id: { y: { $year: '$fecha' }, m: { $month: '$fecha' } },
          total: { $sum: 1 },
        },
      },
      { $sort: { '_id.y': 1, '_id.m': 1 } },
      {
        $project: {
          _id: 0,
          year: '$_id.y',
          month: '$_id.m',
          total: 1,
        },
      },
    ]);

    res.json(data);
  } catch (error) {
    console.error('appointmentsLastMonths:', error);
    res.status(500).json({ message: 'Error al obtener citas por meses', error: error.message });
  }
};

/**
 * GET /api/metrics/top-diseases?months=5
 * Devuelve top 3 diagnósticos (enfermedades) en citas completadas en los últimos `months` meses.
 * Respuesta: [{ diagnostico, total }, ...]
 */
export const topDiseasesLastMonths = async (req, res) => {
  try {
    const months = Math.max(1, Number(req.query.months || 5));
    const now = new Date();
    const start = startOfMonthUTC(now.getUTCFullYear(), now.getUTCMonth() - (months - 1));

    const data = await Cita.aggregate([
      {
        $match: {
          fecha: { $gte: start },
          estado: 'completada',
          diagnostico: { $ne: null },
        },
      },
      { $group: { _id: '$diagnostico', total: { $sum: 1 } } },
      { $sort: { total: -1 } },
      { $limit: 3 },
      { $project: { _id: 0, diagnostico: '$_id', total: 1 } },
    ]);

    res.json(data);
  } catch (error) {
    console.error('topDiseasesLastMonths:', error);
    res.status(500).json({ message: 'Error al obtener top de diagnósticos', error: error.message });
  }
};

/**
 * GET /api/metrics/doctor/:medicoId/appointments?date=YYYY-MM-DD
 * Devuelve las citas del médico en el día especificado (por defecto hoy).
 * Respuesta: [CitaPopulatePaciente, ...]
 */
export const doctorAppointmentsByDay = async (req, res) => {
  try {
    const medicoId = toObjectId(req.params.medicoId);
    if (!medicoId) return res.status(400).json({ message: 'medicoId inválido' });

    const date = req.query.date ? new Date(req.query.date) : new Date();
    if (isNaN(date.getTime())) return res.status(400).json({ message: 'date inválida' });

    const start = startOfDayUTC(date);
    const end = endOfDayUTC(date);

    const items = await Cita.find({ medico: medicoId, fecha: { $gte: start, $lt: end } })
      .populate('paciente', 'nombre edad dni sexo')
      .populate('medico', 'nombre especialidad')
      .sort({ hora: 1 });

    res.json(items);
  } catch (error) {
    console.error('doctorAppointmentsByDay:', error);
    res.status(500).json({ message: 'Error al obtener citas del día para el médico', error: error.message });
  }
};

/**
 * GET /api/metrics/doctor/:medicoId/patients-by-week?month=YYYY-MM
 * Devuelve la cantidad de pacientes distintos por cada una de las 4 semanas del mes especificado (o mes actual).
 * Respuesta: [{ week: 1, count: 10 }, { week: 2, count: 5 }, ...]
 */
export const doctorPatientsByWeek = async (req, res) => {
  try {
    const medicoId = toObjectId(req.params.medicoId);
    if (!medicoId) return res.status(400).json({ message: 'medicoId inválido' });

    const ref = req.query.month ? new Date(req.query.month + '-01') : new Date();
    if (isNaN(ref.getTime())) return res.status(400).json({ message: 'month inválido. Usa YYYY-MM' });

    const y = ref.getUTCFullYear();
    const m = ref.getUTCMonth();
    const start = startOfMonthUTC(y, m);
    const end = endOfMonthUTC(y, m);

    const data = await Cita.aggregate([
      { $match: { medico: medicoId, fecha: { $gte: start, $lt: end } } },
      {
        $project: {
          paciente: 1,
          day: { $dayOfMonth: '$fecha' },
        },
      },
      {
        $project: {
          paciente: 1,
          weekOfMonth: {
            $add: [{ $floor: { $divide: [{ $subtract: ['$day', 1] }, 7] } }, 1],
          },
        },
      },
      {
        $project: {
          paciente: 1,
          week: { $cond: [{ $gt: ['$weekOfMonth', 4] }, 4, '$weekOfMonth'] },
        },
      },
      { $group: { _id: { week: '$week' }, pacientes: { $addToSet: '$paciente' } } },
      { $project: { _id: 0, week: '$_id.week', count: { $size: '$pacientes' } } },
      { $sort: { week: 1 } },
    ]);

    // Normalizar a semanas 1..4
    const result = [1, 2, 3, 4].map((w) => ({ week: w, count: data.find((x) => x.week === w)?.count || 0 }));
    res.json(result);
  } catch (error) {
    console.error('doctorPatientsByWeek:', error);
    res.status(500).json({ message: 'Error al obtener pacientes por semana', error: error.message });
  }
};

/**
 * GET /api/metrics/doctor/:medicoId/pacientes
 * Devuelve lista de pacientes del médico con: nombre, edad, ultimo diagnóstico (si existe) y próxima cita (fecha)
 * Respuesta: [{ pacienteId, nombre, edad, diagnostico, proximaCita }, ...]
 */
export const doctorPatientsTable = async (req, res) => {
  try {
    const medicoId = toObjectId(req.params.medicoId);
    if (!medicoId) return res.status(400).json({ message: 'medicoId inválido' });

    const today = startOfDayUTC(new Date());

    // 1) Obtener ids de pacientes distintos atendidos por el médico
    const pacientesDistinct = await Cita.aggregate([
      { $match: { medico: medicoId } },
      { $group: { _id: '$paciente' } },
    ]);
    const pacienteIds = pacientesDistinct.map((p) => p._id);
    if (pacienteIds.length === 0) return res.json([]);

    // 2) Último diagnóstico por paciente en citas completadas
    const ultimosDiag = await Cita.aggregate([
      { $match: { medico: medicoId, estado: 'completada' } },
      { $sort: { paciente: 1, fecha: -1 } },
      {
        $group: {
          _id: '$paciente',
          ultimoDiagnostico: { $first: '$diagnostico' },
          fechaUltimoDiagnostico: { $first: '$fecha' },
        },
      },
    ]);
    const mapDiag = new Map(ultimosDiag.map((d) => [String(d._id), d]));

    // 3) Próxima cita futura y pendiente por paciente
    const proximas = await Cita.aggregate([
      { $match: { medico: medicoId, estado: 'pendiente', fecha: { $gte: today } } },
      { $group: { _id: '$paciente', proximaCita: { $min: '$fecha' } } },
    ]);
    const mapProx = new Map(proximas.map((p) => [String(p._id), p.proximaCita]));

    // 4) Datos básicos de pacientes
    const pacientes = await Paciente.find({ _id: { $in: pacienteIds } }).select('nombre edad dni sexo');

    const rows = pacientes.map((p) => {
      const diag = mapDiag.get(String(p._id));
      const prox = mapProx.get(String(p._id)) || null;
      return {
        pacienteId: p._id,
        nombre: p.nombre,
        edad: p.edad,
        diagnostico: diag?.ultimoDiagnostico || null,
        proximaCita: prox,
      };
    });

    res.json(rows);
  } catch (error) {
    console.error('doctorPatientsTable:', error);
    res.status(500).json({ message: 'Error al armar tabla de pacientes del médico', error: error.message });
  }
};


// FUNCIONES ÚTILES

function getDates(start, end){
  const parseMMYYYY = (s) => {
    const parts = s.split('/');
    if (parts.length !== 2) return null;
    const month = Number(parts[0]);
    const year = Number(parts[1]);
    if (!Number.isInteger(month) || !Number.isInteger(year)) return null;
    if (month < 1 || month > 12) return null;
    return { month, year };
  };

  const s = parseMMYYYY(start);
  const e = parseMMYYYY(end);

  return { s, e };
}

/**
 * GET /api/metrics/appointments-by-range?start=MM/YYYY&end=MM/YYYY
 * Ejemplo: /api/metrics/appointments-by-range?start=03/2025&end=08/2025
 * Respuesta: [{ year: 2025, month: 3, total: 12 }, ...] (todos los meses en el rango, total 0 si no hay citas)
 */
export const appointmentsByRange = async (req, res) => {
  try {
    const { start, end } = req.query;
    if (!start || !end) {
      return res.status(400).json({ message: 'Debes enviar start y end en formato MM/YYYY' });
    }

    const parseMMYYYY = (s) => {
      const parts = s.split('/');
      if (parts.length !== 2) return null;
      const month = Number(parts[0]);
      const year = Number(parts[1]);
      if (!Number.isInteger(month) || !Number.isInteger(year)) return null;
      if (month < 1 || month > 12) return null;
      return { month, year };
    };

    const s = parseMMYYYY(start);
    const e = parseMMYYYY(end);
    if (!s || !e) return res.status(400).json({ message: 'Formato inválido. Usa MM/YYYY' });

    // Construir fechas límites en UTC:
    const startDate = new Date(Date.UTC(s.year, s.month - 1, 1));          // primer día del mes start
    const endDate = new Date(Date.UTC(e.year, e.month, 1));               // primer día del mes siguiente a end (no inclusivo)

    if (startDate.getTime() >= endDate.getTime()) {
      return res.status(400).json({ message: 'El rango es inválido: start debe ser anterior o igual a end' });
    }

    // Agregación: contar citas por year/month dentro del rango
    const agg = await Cita.aggregate([
      { $match: { fecha: { $gte: startDate, $lt: endDate } } },
      {
        $group: {
          _id: { y: { $year: '$fecha' }, m: { $month: '$fecha' } },
          total: { $sum: 1 }
        }
      },
      { $sort: { '_id.y': 1, '_id.m': 1 } },
      {
        $project: {
          _id: 0,
          year: '$_id.y',
          month: '$_id.m',
          total: 1
        }
      }
    ]);

    // Mapear resultados para búsqueda rápida
    const map = new Map(agg.map((r) => [`${r.year}-${r.month}`, r.total]));

    // Construir lista completa de meses entre start y end (inclusive)
    const months = [];
    for (let cur = new Date(startDate); cur < endDate; cur = new Date(Date.UTC(cur.getUTCFullYear(), cur.getUTCMonth() + 1, 1))) {
      const year = cur.getUTCFullYear();
      const month = cur.getUTCMonth() + 1; // 1..12
      const key = `${year}-${month}`;
      months.push({ year, month, total: map.get(key) || 0 });
    }

    res.json(months);
  } catch (error) {
    console.error('appointmentsByRange:', error);
    res.status(500).json({ message: 'Error al obtener citas por rango', error: error.message });
  }
};


// Obtener las 3 enfermedades más comunes en un rango de fechas
export const getTopEnfermedades = async (req, res) => {
    try {
        const { start, end } = req.query;

        if (!start || !end) {
            return res.status(400).json({ message: "Debes enviar fechaInicio y fechaFin como parámetros" });
        }

        const { s, e } = getDates(start, end);

        // Convertir a objeto Date
        const inicio = new Date(Date.UTC(s.year, s.month - 1, 1));
        const fin = new Date(Date.UTC(e.year, e.month, 1));

        console.log('FECHAS');
        console.log(inicio, fin);


        const topEnfermedades = await Cita.aggregate([
            {
                $match: {
                    fecha: { $gte: inicio, $lte: fin },
                    estado: "completada",       // solo tiene sentido en completadas
                    diagnostico: { $ne: null }  // excluir las que no tienen diagnóstico
                }
            },
            {
                $group: {
                    _id: "$diagnostico",      // agrupar por enfermedad
                    cantidad: { $sum: 1 }     // contar
                }
            },
            { $sort: { cantidad: -1 } },      // ordenar por cantidad descendente
            { $limit: 3 }                     // devolver solo las 3 más comunes
        ]);

        console.log('RESULT: ', topEnfermedades)
        res.json(topEnfermedades);

    } catch (error) {
        console.error(error);
        res.status(500).json({ message: "Error al obtener las enfermedades más comunes" });
    }
};


export const doctorPatientsByWeekAll = async (req, res) => {
  try {
    const medicoId = toObjectId(req.params.medicoId);
    if (!medicoId) return res.status(400).json({ message: 'medicoId inválido' });

    const ref = req.query.month ? new Date(req.query.month + '-01') : new Date();
    if (isNaN(ref.getTime())) return res.status(400).json({ message: 'month inválido. Usa YYYY-MM' });

    const y = ref.getUTCFullYear();
    const m = ref.getUTCMonth();
    const start = startOfMonthUTC(y, m);
    const end = endOfMonthUTC(y, m);

    const data = await Cita.aggregate([
      { $match: { medico: medicoId, fecha: { $gte: start, $lt: end } } },
      {
        $project: {
          paciente: 1,
          day: { $dayOfMonth: '$fecha' },
        },
      },
      {
        $project: {
          paciente: 1,
          weekOfMonth: {
            $add: [{ $floor: { $divide: [{ $subtract: ['$day', 1] }, 7] } }, 1],
          },
        },
      },
      {
        $project: {
          week: { $cond: [{ $gt: ['$weekOfMonth', 4] }, 4, '$weekOfMonth'] },
        },
      },
      { $group: { _id: '$week', count: { $sum: 1 } } }, // 👈 cuenta todas las citas
      { $project: { _id: 0, week: '$_id', count: 1 } },
      { $sort: { week: 1 } },
    ]);

    // Normalizar a semanas 1..4
    const result = [1, 2, 3, 4].map((w) => ({
      week: w,
      count: data.find((x) => x.week === w)?.count || 0,
    }));

    res.json(result);
  } catch (error) {
    console.error('doctorPatientsByWeekAll:', error);
    res.status(500).json({ message: 'Error al obtener pacientes por semana', error: error.message });
  }
};

export const getCitasPorDoctorEnMesActual = async (req, res) => {
  try {
    // Obtener medicoId (soportando varios nombres por si la ruta usa otro param)
    const medicoId = req.params.medicoId || req.params.doctorId || req.params.id || req.query.medicoId;
    if (!medicoId || !mongoose.isValidObjectId(medicoId)) {
      return res.status(400).json({ message: 'medicoId inválido' });
    }

    // Si viene ?month=YYYY-MM lo usamos, si no usamos la fecha actual (UTC)
    let ref;
    if (req.query.month) {
      // Ej: "2025-09" -> crear 1ro de ese mes en UTC
      const parts = req.query.month.split('-');
      if (parts.length !== 2) return res.status(400).json({ message: 'month inválido. Usa YYYY-MM' });
      const year = Number(parts[0]);
      const month = Number(parts[1]) - 1;
      if (isNaN(year) || isNaN(month)) return res.status(400).json({ message: 'month inválido. Usa YYYY-MM' });
      ref = new Date(Date.UTC(year, month, 1));
    } else {
      const now = new Date();
      ref = new Date(Date.UTC(now.getUTCFullYear(), now.getUTCMonth(), 1));
    }

    const year = ref.getUTCFullYear();
    const month = ref.getUTCMonth();

    // Rango UTC: [start, end)
    const start = new Date(Date.UTC(year, month, 1, 0, 0, 0, 0));
    const end = new Date(Date.UTC(year, month + 1, 1, 0, 0, 0, 0));

    // DEBUG: imprime los límites (borra luego)
    console.log(`getCitasPorDoctorEnMesActual - medicoId=${medicoId} start=${start.toISOString()} end=${end.toISOString()}`);

    // Contar documentos en rango (se usa new ObjectId para forzar casteo)
    const cantidadCitas = await Cita.countDocuments({
      medico: new mongoose.Types.ObjectId(medicoId),
      fecha: { $gte: start, $lt: end }
    });

    return res.json({
      medicoId,
      mes: month + 1,
      anio: year,
      cantidadCitas
    });
  } catch (error) {
    console.error('getCitasPorDoctorEnMesActual:', error);
    return res.status(500).json({ message: 'Error al obtener citas del mes', error: error.message });
  }
};


export const doctorAppointmentsToday = async (req, res) => {
  try {
    const medicoId = toObjectId(req.params.medicoId);
    if (!medicoId) return res.status(400).json({ message: 'medicoId inválido' });

    const now = new Date();
    const start = startOfDayUTC(now); // 00:00:00 UTC de hoy
    const end   = endOfDayUTC(now);   // 00:00:00 UTC de mañana

    const cantidadCitas = await Cita.countDocuments({
      medico: medicoId,
      fecha: { $gte: start, $lt: end },
    });

    return res.json({
      dia: start.getUTCDate(),
      mes: start.getUTCMonth() + 1,      // 1..12
      anio: start.getUTCFullYear(),
      cantidadCitas,
    });
  } catch (error) {
    console.error('doctorAppointmentsToday:', error);
    return res.status(500).json({ message: 'Error al contar citas de hoy', error: error.message });
  }
};