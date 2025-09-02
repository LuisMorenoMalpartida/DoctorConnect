import Cita from '../models/Cita.js';
import mongoose from 'mongoose';
import Paciente from '../models/Paciente.js';

// Listar citas con filtros opcionales (médico, paciente, fecha)
export const listar = async (req, res) => {
  try {
    const { medicoId, pacienteId, fecha } = req.query;
    const q = {};

    if (medicoId && mongoose.isValidObjectId(medicoId)) {
      q.medico = medicoId;
    }
    if (pacienteId && mongoose.isValidObjectId(pacienteId)) {
      q.paciente = pacienteId;
    }
    if (fecha) {
      const inicio = new Date(fecha);
      inicio.setHours(0, 0, 0, 0);

      const fin = new Date(fecha);
      fin.setHours(23, 59, 59, 999);

      q.fecha = { $gte: inicio, $lte: fin };
    }

    const citas = await Cita.find(q)
      .populate('medico', 'nombre especialidad')
      .populate('paciente', 'nombre apellido edad');

    res.json(citas);
  } catch (error) {
    console.error(error);
    res.status(500).json({ message: 'Error al listar las citas' });
  }
};

// Crear una nueva cita
export const crear = async (req, res) => {
  try {
    console.log("BODY RECIBIDO:", req.body); 
    const { medico, paciente, fecha, hora, estado, diagnostico } = req.body;

    let nuevaCita;

    if (estado == "pendiente") {
      nuevaCita = new Cita({
        medico,
        paciente,
        fecha,
        hora,
        estado: 'pendiente',
        diagnostico: null
      });
    } else {
      nuevaCita = new Cita({
        medico,
        paciente,
        fecha,
        hora,
        estado,
        diagnostico,
      });
    }

    const citaGuardada = await nuevaCita.save();
    res.status(201).json(citaGuardada);
  } catch (error) {
    console.error(error);
    res.status(500).json({ message: 'Error al crear la cita' });
  }
};

// Obtener una cita por ID
export const obtener = async (req, res) => {
  try {
    const { id } = req.params;
    if (!mongoose.isValidObjectId(id)) return res.status(400).json({ message: 'ID inválido' });

    const cita = await Cita.findById(id)
      .populate('medico', 'nombre especialidad calificacion')
      .populate('paciente', 'nombre edad dni sexo');

    if (!cita) return res.status(404).json({ message: 'Cita no encontrada' });

    res.json(cita);
  } catch (error) {
    console.error(error);
    res.status(500).json({ message: 'Error al obtener la cita', error: error.message });
  }
};


// Actualizar cita (ej: diagnóstico o estado)
export const actualizar = async (req, res) => {
  try {
    const { id } = req.params;
    const { diagnostico, estado } = req.body;

    const cita = await Cita.findByIdAndUpdate(
      id,
      { diagnostico, estado },
      { new: true }
    );

    if (!cita) {
      return res.status(404).json({ message: 'Cita no encontrada' });
    }

    res.json(cita);
  } catch (error) {
    console.error(error);
    res.status(500).json({ message: 'Error al actualizar la cita' });
  }
};

// Eliminar cita
export const eliminar = async (req, res) => {
  try {
    const { id } = req.params;

    const cita = await Cita.findByIdAndDelete(id);

    if (!cita) {
      return res.status(404).json({ message: 'Cita no encontrada' });
    }

    res.json({ message: 'Cita eliminada correctamente' });
  } catch (error) {
    console.error(error);
    res.status(500).json({ message: 'Error al eliminar la cita' });
  }
};


// Obtener citas de un médico en una fecha específica
export const getAppointmentsByDoctorAndDate = async (req, res) => {
  try {
    const { fecha, medicoId } = req.query;

    // Validar ID del médico
    if (!mongoose.isValidObjectId(medicoId)) {
      return res.status(400).json({ message: 'ID de médico inválido' });
    }

    // Validar y construir rango de fecha (inicio y fin del día)
    if (!fecha) {
      return res.status(400).json({ message: 'La fecha es requerida' });
    }
    const inicio = new Date(fecha);
    inicio.setHours(0, 0, 0, 0);
    const fin = new Date(fecha);
    fin.setHours(23, 59, 59, 999);

    // Consulta
    const citas = await Cita.find({
      medico: medicoId,
      fecha: { $gte: inicio, $lte: fin }
    })
      .populate('medico', 'nombre especialidad')
      .populate('paciente', 'nombre apellido edad');

    res.json(citas);
  } catch (error) {
    console.error(error);
    res.status(500).json({ message: 'Error al obtener citas por médico y fecha' });
  }
};


// devuelve citas
export const obtenerCitas = async (req, res) => {
  try {
    const { medicoId, paciente } = req.query;

    // Construimos el filtro inicial: citas desde HOY en adelante
    const filtro = {
      fecha: { $gte: new Date().setHours(0, 0, 0, 0) } // >= hoy
    };

    // Si mandan el médico, lo agregamos
    if (medicoId) {
      filtro.medico = medicoId;
    }

    // Si mandan nombre de paciente, buscamos los ids que coinciden
    let pacientesIds = [];
    if (paciente) {
      const pacientes = await Paciente.find({
        nombre: { $regex: paciente, $options: 'i' } // búsqueda insensible a mayúsculas
      }).select('_id');

      pacientesIds = pacientes.map(p => p._id);

      // Si no hay coincidencias, devolvemos vacío directamente
      if (pacientesIds.length === 0) {
        return res.json([]);
      }

      filtro.paciente = { $in: pacientesIds };
    }

    // Ejecutamos la consulta
    const citas = await Cita.find(filtro)
      .populate('medico', 'nombre especialidad')
      .populate('paciente', 'nombre documento edad')
      .sort({ fecha: 1, hora: 1 });

    res.json(citas);
  } catch (error) {
    console.error(error);
    res.status(500).json({ msg: 'Error al obtener las citas' });
  }
};