require('dotenv').config();
const express = require('express');
const mongoose = require('mongoose');
const cors = require('cors');
const notesRouter = require('./routes/notes');

const app = express();
const PORT = process.env.PORT || 3000;

app.use(cors());
app.use(express.json());

// Rutas
app.use('/api/notes', notesRouter);

// Ruta de salud (para verificar que el servidor está vivo en Render)
app.get('/health', (req, res) => {
  res.json({ status: 'OK', timestamp: new Date() });
});


mongoose.connect(process.env.MONGODB_URI)
  .then(() => {
    console.log('Conectado a MongoDB Atlas');
    app.listen(PORT, () => console.log(`Servidor corriendo en puerto ${PORT}`));
  })
  .catch(err => {
    console.error(' Error de conexión:', err);
    process.exit(1);
  });