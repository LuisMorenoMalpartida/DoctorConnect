import Paciente from '../models/Paciente.js';

export const listar = async (req, res) => {
    const items = await Paciente.find().sort({ createdAt: -1 });
    res.json(items);
};

export const crear = async (req, res) => {
    const item = await Paciente.create(req.body);
    res.status(201).json(item);
};

export const obtener = async (req, res) => {
    const item = await Paciente.findById(req.params.id);
    if (!item) return res.status(404).json({ message: 'No encontrado' });
    res.json(item);
};

export const actualizar = async (req, res) => {
    const item = await Paciente.findByIdAndUpdate(req.params.id, req.body, { new: true });
    if (!item) return res.status(404).json({ message: 'No encontrado' });
    res.json(item);
};

export const eliminar = async (req, res) => {
    const item = await Paciente.findByIdAndDelete(req.params.id);
    if (!item) return res.status(404).json({ message: 'No encontrado' });
    res.json({ ok: true });
};