import mongoose from 'mongoose';

const pacienteSchema = new mongoose.Schema(
    {
        dni: { type: String, required: true, unique: true, trim: true },
        nombre: { type: String, required: true, trim: true },
        sexo: { type: String, enum: ['M', 'F', 'O'], required: true },
        edad: { type: Number, required: true, min: 0}        
    },
    { timestamps: true }
);

pacienteSchema.index({ dni: 1 }, { unique: true });

export default mongoose.model('Paciente', pacienteSchema);