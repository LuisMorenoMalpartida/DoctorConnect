// src/controllers/auth.controller.js
import bcrypt from 'bcryptjs';
import jwt from 'jsonwebtoken';
import Medico from '../models/Medico.js';
import { compareDescriptors } from '../utils/face.js';

const JWT_SECRET = process.env.JWT_SECRET || 'dev_secret_change_me';
const JWT_EXPIRES_IN = process.env.JWT_EXPIRES_IN || '8h';
const SALT_ROUNDS = Number(process.env.BCRYPT_SALT_ROUNDS || 12);

function signToken(medico) {
  return jwt.sign(
    { sub: medico._id.toString(), email: medico.email, role: 'medico' },
    JWT_SECRET,
    { expiresIn: JWT_EXPIRES_IN }
  );
}

// POST /api/auth/register  (opcional para crear nuevos médicos)
export const register = async (req, res) => {
  try {
    const { dni, nombre, especialidad, email, password } = req.body;
    if (!dni || !nombre || !especialidad || !email || !password) {
      return res.status(400).json({ message: 'dni, nombre, especialidad, email y password son requeridos' });
    }

    if (await Medico.findOne({ email })) return res.status(409).json({ message: 'Email ya registrado' });
    if (await Medico.findOne({ dni })) return res.status(409).json({ message: 'DNI ya registrado' });

    const passwordHash = await bcrypt.hash(password, SALT_ROUNDS);
    const medico = await Medico.create({ dni, nombre, especialidad, email: email.toLowerCase(), passwordHash });

    const token = signToken(medico);
    return res.status(201).json({
      token,
      medico: { id: medico._id, nombre: medico.nombre, email: medico.email, especialidad: medico.especialidad }
    });
  } catch (err) {
    console.error('register:', err);
    return res.status(500).json({ message: 'Error en registro' });
  }
};

// POST /api/auth/login-password
export const loginPassword = async (req, res) => {
  try {
    const { email, password } = req.body;
    if (!email || !password) return res.status(400).json({ message: 'Email y password son requeridos' });

    const medico = await Medico.findOne({ email: email.toLowerCase() });
    if (!medico) return res.status(401).json({ message: 'Credenciales inválidas' });

    const ok = await bcrypt.compare(password, medico.passwordHash || '');
    if (!ok) return res.status(401).json({ message: 'Credenciales inválidas' });

    const token = signToken(medico);
    return res.json({
      token,
      medico: { id: medico._id, nombre: medico.nombre, email: medico.email, especialidad: medico.especialidad }
    });
  } catch (err) {
    console.error('loginPassword:', err);
    return res.status(500).json({ message: 'Error en login' });
  }
};

// GET /api/auth/me
export const me = async (req, res) => {
  try {
    const userId = req.user?.sub;
    if (!userId) return res.status(401).json({ message: 'No autenticado' });

    const medico = await Medico.findById(userId).select('-passwordHash -faceDescriptor');
    if (!medico) return res.status(404).json({ message: 'Médico no encontrado' });
    return res.json(medico);
  } catch (err) {
    console.error('me:', err);
    return res.status(500).json({ message: 'Error' });
  }
};

// POST /api/auth/change-password
export const changePassword = async (req, res) => {
  try {
    const userId = req.user?.sub;
    const { oldPassword, newPassword } = req.body;
    if (!userId) return res.status(401).json({ message: 'No autenticado' });
    if (!oldPassword || !newPassword) return res.status(400).json({ message: 'oldPassword y newPassword son requeridos' });

    const medico = await Medico.findById(userId);
    if (!medico) return res.status(404).json({ message: 'Médico no encontrado' });

    const ok = await bcrypt.compare(oldPassword, medico.passwordHash || '');
    if (!ok) return res.status(401).json({ message: 'Contraseña actual incorrecta' });

    medico.passwordHash = await bcrypt.hash(newPassword, SALT_ROUNDS);
    await medico.save();
    return res.json({ message: 'Contraseña actualizada' });
  } catch (err) {
    console.error('changePassword:', err);
    return res.status(500).json({ message: 'Error al cambiar contraseña' });
  }
};


export const registerFace = async (req, res) => {
  const userId = req.user?.sub;
  const { faceDescriptor } = req.body;
  if (!userId) return res.status(401).json({ message: 'No autenticado' });
  if (!Array.isArray(faceDescriptor) || faceDescriptor.length < 64) {
    return res.status(400).json({ message: 'faceDescriptor inválido' });
  }
  const medico = await Medico.findById(userId);
  if (!medico) return res.status(404).json({ message: 'Médico no encontrado' });
  medico.faceDescriptor = faceDescriptor.map(Number);
  medico.faceUpdatedAt = new Date();
  await medico.save();
  return res.json({ message: 'Reconocimiento facial registrado exitosamente' });
};

export const loginFace = async (req, res) => {
  const { email, faceDescriptor } = req.body;
  if (!email || !Array.isArray(faceDescriptor)) return res.status(400).json({ message: 'Faltan datos' });
  const medico = await Medico.findOne({ email: email.toLowerCase() });
  if (!medico || !Array.isArray(medico.faceDescriptor)) return res.status(401).json({ message: 'No enrolado' });
  const { match, distance } = compareDescriptors(faceDescriptor, medico.faceDescriptor);
  if (!match) return res.status(401).json({ message: 'Rostro no reconocido', distance });
  const token = signToken(medico);
  return res.json({ token, medico: { id: medico._id, nombre: medico.nombre, email: medico.email } });
};