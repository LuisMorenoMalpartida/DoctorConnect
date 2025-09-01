import 'dotenv/config';
import express from 'express';
import cors from 'cors';
import morgan from 'morgan';
import { connectDB } from './utils/db.js';

import pacienteRoutes from './routes/paciente.routes.js';
import medicoRoutes from './routes/medico.routes.js';
import citaRoutes from './routes/cita.routes.js';
import metricsRoutes from './routes/metrics.routes.js';
import authRoutes from './routes/auth.routes.js';

const app = express();
app.use(cors());
app.use(express.json());
app.use(morgan('dev'));

connectDB();

app.get('/', (_, res) => res.json({ status: 'ok' }));
app.use('/api/pacientes', pacienteRoutes);
app.use('/api/medicos', medicoRoutes);
app.use('/api/citas', citaRoutes);
app.use('/api/metrics', metricsRoutes);
app.use('/api/auth', authRoutes);

const PORT = process.env.PORT || 4000;
app.listen(PORT, () => console.log(`API en puerto ${PORT}`));