const Grano = require('../models/Grano');

const getGranos = async (req, res) => {
  try {
    const { roast, acidity, process, search } = req.query;
    const filter = { available: true };

    if (roast) filter.roast = roast;
    if (process) filter.process = new RegExp(process, 'i');
    if (search) filter.name = new RegExp(search, 'i');

    const granos = await Grano.find(filter).sort({ createdAt: -1 });
    res.json(granos);
  } catch (error) {
    res.status(500).json({ message: 'Error al obtener granos', error: error.message });
  }
};

const getGranoById = async (req, res) => {
  try {
    const grano = await Grano.findById(req.params.id);
    if (!grano) return res.status(404).json({ message: 'Grano no encontrado' });
    res.json(grano);
  } catch (error) {
    res.status(500).json({ message: 'Error al obtener grano', error: error.message });
  }
};

const createGrano = async (req, res) => {
  try {
    const grano = await Grano.create(req.body);
    res.status(201).json(grano);
  } catch (error) {
    res.status(400).json({ message: 'Error al crear grano', error: error.message });
  }
};

const updateGrano = async (req, res) => {
  try {
    const grano = await Grano.findByIdAndUpdate(req.params.id, req.body, {
      new: true,
      runValidators: true,
    });
    if (!grano) return res.status(404).json({ message: 'Grano no encontrado' });
    res.json(grano);
  } catch (error) {
    res.status(400).json({ message: 'Error al actualizar grano', error: error.message });
  }
};

const deleteGrano = async (req, res) => {
  try {
    const grano = await Grano.findByIdAndUpdate(
      req.params.id,
      { available: false },
      { new: true }
    );
    if (!grano) return res.status(404).json({ message: 'Grano no encontrado' });
    res.json({ message: 'Grano eliminado correctamente' });
  } catch (error) {
    res.status(500).json({ message: 'Error al eliminar grano', error: error.message });
  }
};

const hardDeleteGrano = async (req, res) => {
  try {
    const grano = await Grano.findByIdAndDelete(req.params.id);
    if (!grano) return res.status(404).json({ message: 'Grano no encontrado' });
    res.json({ message: `Grano "${grano.name}" eliminado permanentemente` });
  } catch (error) {
    res.status(500).json({ message: 'Error al eliminar grano', error: error.message });
  }
};

module.exports = { getGranos, getGranoById, createGrano, updateGrano, deleteGrano, hardDeleteGrano };
