import { Schema, model, connect } from 'mongoose';
import { readFileSync } from 'fs';

// Cambia aquí por tu string de conexión real de MongoDB Atlas
const MONGODB_URI = 'mongodb+srv://nelson:6zDAMgKDdrAOCrkJ@doctor.nfmusku.mongodb.net/?retryWrites=true&w=majority&appName=doctor';

// Define el esquema (debe coincidir con tu modelo en el backend)
const citaSchema = new Schema({
  fecha: Date,
  hora: String,
  medico: Schema.Types.ObjectId,
  paciente: Schema.Types.ObjectId,
  estado: String,
  diagnostico: String
});

const Cita = model('Cita', citaSchema);

async function importarCitas() {
  try {
    await connect(MONGODB_URI);
    console.log('Conectado a MongoDB');

    // Leer el JSON (ajusta la ruta si es necesario)
    const citasData = JSON.parse(readFileSync('citas_2025.json', 'utf8'));

    // Insertar todos los documentos
    await Cita.insertMany(citasData);

    console.log('Importación completada');
    process.exit(0);
  } catch (error) {
    console.error('Error importando citas:', error);
    process.exit(1);
  }
}

importarCitas();
