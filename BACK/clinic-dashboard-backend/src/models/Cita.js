import mongoose from 'mongoose';

const citaSchema = new mongoose.Schema(
    {
        fecha: { type: Date, required: true },
        hora: { type: String, required: true },
        medico: { type: mongoose.Schema.Types.ObjectId, ref: 'Medico', required: true },
        paciente: { type: mongoose.Schema.Types.ObjectId, ref: 'Paciente', required: true },
        estado: { type: String, enum: ['pendiente', 'completada', 'cancelada'], default: 'pendiente' },
        diagnostico: { type: String, default: null, trim: true }
    },
    { timestamps: true }
);

// Reglas de negocio: validar diagnostico según estado
citaSchema.pre('validate', function (next) {
    if (this.estado === 'completada' && !this.diagnostico) {
        this.invalidate('diagnostico', 'El diagnóstico es obligatorio cuando la cita está completada');
    }
    if (this.estado === 'pendiente' && this.diagnostico) {
        this.invalidate('diagnostico', 'Una cita pendiente no debe tener diagnóstico');
    }
    next();
});


citaSchema.index({ medico: 1, fecha: 1 });
citaSchema.index({ paciente: 1, fecha: 1 });
citaSchema.index({ fecha: 1 });

export default mongoose.model('Cita', citaSchema);