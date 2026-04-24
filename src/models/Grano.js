const mongoose = require('mongoose');

const granoSchema = new mongoose.Schema({
  name:          { type: String, required: true, trim: true },
  origin:        { type: String, required: true },
  region:        { type: String },
  altitude:      { type: String },
  variety:       { type: String },
  process:       { type: String },
  roast:         { type: String, enum: ['Ligero', 'Medio-Ligero', 'Medio', 'Medio-Oscuro', 'Oscuro'] },
  notes:         [{ type: String }],
  intensity:     { type: Number, min: 1, max: 5 },
  acidity:       { type: String },
  body:          { type: String },
  description:   { type: String },
  weight:        { type: String },
  price:         { type: String },
  harvest:       { type: String },
  certification: [{ type: String }],
  img:           { type: String },
  available:     { type: Boolean, default: true },
}, { timestamps: true });

module.exports = mongoose.model('Grano', granoSchema);
