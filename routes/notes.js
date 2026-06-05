const express = require('express');
const router = express.Router();
const Note = require('../models/Note');

// GET - Obtener todas las notas
router.get('/', async (req, res) => {
  try {
    const notes = await Note.find().sort({ createdAt: -1 });
    res.json(notes);
  } catch (err) {
    res.status(500).json({ error: 'Error al obtener notas' });
  }
});

// POST - Crear nueva nota
router.post('/', async (req, res) => {
  try {
    const { title, content, type, status } = req.body;
    if (!title || !content) {
      return res.status(400).json({ error: 'Título y contenido son requeridos' });
    }
    const note = new Note({ title, content, type, status });
    const saved = await note.save();
    res.status(201).json(saved);
  } catch (err) {
    res.status(500).json({ error: 'Error al crear nota' });
  }
});

// PUT - Actualizar nota
router.put('/:id', async (req, res) => {
  try {
    const updated = await Note.findByIdAndUpdate(
      req.params.id,
      { ...req.body, updatedAt: new Date() },
      { new: true }
    );
    if (!updated) return res.status(404).json({ error: 'Nota no encontrada' });
    res.json(updated);
  } catch (err) {
    res.status(500).json({ error: 'Error al actualizar nota' });
  }
});

// DELETE - Eliminar nota
router.delete('/:id', async (req, res) => {
  try {
    const deleted = await Note.findByIdAndDelete(req.params.id);
    if (!deleted) return res.status(404).json({ error: 'Nota no encontrada' });
    res.json({ message: 'Nota eliminada correctamente' });
  } catch (err) {
    res.status(500).json({ error: 'Error al eliminar nota' });
  }
});

// PATCH - Cambiar estado de tarea
router.patch('/:id/status', async (req, res) => {
  try {
    const { status } = req.body;
    const updated = await Note.findByIdAndUpdate(
      req.params.id,
      { status, updatedAt: new Date() },
      { new: true }
    );
    res.json(updated);
  } catch (err) {
    res.status(500).json({ error: 'Error al cambiar estado' });
  }
});

module.exports = router;