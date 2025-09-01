import mongoose from 'mongoose';

const medicoSchema = new mongoose.Schema(
    {
        dni: { type: String, required: true, unique: true, trim: true },
        nombre: { type: String, required: true, trim: true },
        especialidad: { type: String, required: true, trim: true },
        calificacion: { type: Number, min: 0, max: 5, default: 0 }, 

        email: { type: String, required: true, unique: true, lowercase: true, trim: true },
        passwordHash: { type: String, required: true },

        faceDescriptor: { type: [Number], default: undefined },
        faceUpdatedAt: { type: Date }
    },
    { timestamps: true }
);

medicoSchema.index({ dni: 1 });

export default mongoose.model('Medico', medicoSchema);