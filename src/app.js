const express = require('express');
const cors = require('cors');

const authRoutes = require('./routes/authRoutes');
const granosRoutes = require('./routes/granosRoutes');
const contactosRoutes = require('./routes/contactosRoutes');

const app = express();

app.use(cors({ origin: process.env.FRONTEND_URL || 'http://localhost:5173' }));
app.use(express.json());

app.use('/api/auth', authRoutes);
app.use('/api/granos', granosRoutes);
app.use('/api/contactos', contactosRoutes);

app.get('/', (req, res) => res.json({ message: 'Cota 90 Café API' }));

app.use((req, res) => res.status(404).json({ message: 'Ruta no encontrada' }));

module.exports = app;
