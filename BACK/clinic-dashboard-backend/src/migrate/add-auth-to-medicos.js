// src/migrate/add-auth-to-medicos.js
import 'dotenv/config';
import fs from 'fs';
import bcrypt from 'bcryptjs';
import { connectDB } from '../utils/db.js';
import Medico from '../models/Medico.js';

function randomPassword(len = 10) {
  const chars = 'abcdefghijklmnopqrstuvwxyzABCDEFGHIJKLMNOPQRSTUVWXYZ0123456789!@#$%^&*()';
  let s = '';
  for (let i = 0; i < len; i++) s += chars[Math.floor(Math.random() * chars.length)];
  return s;
}

const run = async () => {
  await connectDB();

  const medicos = await Medico.find({});
  const rows = [];
  for (const m of medicos) {
    // Si ya tiene passwordHash y email, saltar
    if (m.passwordHash && m.email) continue;

    // Generar email basado en dni (asegura unicidad si dni es único)
    const emailFromDni = `${(m.dni || m._id.toString())}@clinic.local`.toLowerCase();

    // Generar contraseña temporal
    const tempPass = randomPassword(10);
    const hash = await bcrypt.hash(tempPass, 12);

    // Actualizar doc
    m.email = m.email || emailFromDni;
    m.passwordHash = m.passwordHash || hash;
    m.faceDescriptor = m.faceDescriptor; // sin cambios
    await m.save();

    rows.push(`${m._id.toString()},${m.email},${tempPass}`);
    console.log(`Updated medico ${m._id} -> ${m.email}`);
  }

  // Escribir CSV
  const outPath = './medicos-migracion.csv';
  fs.writeFileSync(outPath, 'id,email,temporaryPassword\n' + rows.join('\n'), 'utf8');
  console.log('Migración finalizada. CSV en:', outPath);
  process.exit(0);
};

run().catch((err) => {
  console.error('Error en migración:', err);
  process.exit(1);
});
