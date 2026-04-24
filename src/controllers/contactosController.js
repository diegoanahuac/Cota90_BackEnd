const { validationResult } = require('express-validator');
const Contacto = require('../models/Contacto');

const createContacto = async (req, res) => {
  const errors = validationResult(req);
  if (!errors.isEmpty()) return res.status(400).json({ errors: errors.array() });

  try {
    const contacto = await Contacto.create(req.body);
    res.status(201).json({ message: 'Mensaje enviado correctamente', id: contacto._id });
  } catch (error) {
    res.status(500).json({ message: 'Error al enviar mensaje', error: error.message });
  }
};

const getContactos = async (req, res) => {
  try {
    const contactos = await Contacto.find().sort({ createdAt: -1 });
    res.json(contactos);
  } catch (error) {
    res.status(500).json({ message: 'Error al obtener contactos', error: error.message });
  }
};

const markAsRead = async (req, res) => {
  try {
    const contacto = await Contacto.findByIdAndUpdate(
      req.params.id,
      { read: true },
      { new: true }
    );
    if (!contacto) return res.status(404).json({ message: 'Mensaje no encontrado' });
    res.json(contacto);
  } catch (error) {
    res.status(500).json({ message: 'Error al actualizar mensaje', error: error.message });
  }
};

module.exports = { createContacto, getContactos, markAsRead };
