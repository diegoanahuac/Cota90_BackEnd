const mongoose = require('mongoose');

const contactoSchema = new mongoose.Schema({
  name:    { type: String, required: [true, 'El nombre es obligatorio'], trim: true },
  email:   { type: String, required: [true, 'El email es obligatorio'], lowercase: true },
  subject: {
    type: String,
    required: true,
    enum: ['info-granos', 'mayoreo', 'suscripcion', 'envios', 'otro'],
  },
  message: { type: String, required: [true, 'El mensaje es obligatorio'] },
  read:    { type: Boolean, default: false },
}, { timestamps: true });

module.exports = mongoose.model('Contacto', contactoSchema);
