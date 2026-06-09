const express = require('express');
const router = express.Router();
const pool = require('../db');
const verificarToken = require('../middleware/auth');

router.use(verificarToken);

// GET /api/peliculas
router.get('/', async (req, res) => {
  try {
    const result = await pool.query('SELECT * FROM peliculas ORDER BY id ASC');
    res.json(result.rows);
  } catch (err) {
    res.status(500).json({ error: 'Error al obtener películas' });
  }
});

// GET /api/peliculas/:id
router.get('/:id', async (req, res) => {
  const { id } = req.params;
  try {
    const result = await pool.query('SELECT * FROM peliculas WHERE id = $1', [id]);
    if (result.rows.length === 0) return res.status(404).json({ error: 'Película no encontrada' });
    res.json(result.rows[0]);
  } catch (err) {
    res.status(500).json({ error: 'Error al obtener la película' });
  }
});

// POST /api/peliculas
router.post('/', async (req, res) => {
  const { titulo, director, anio, genero, duracion, calificacion } = req.body;
  if (!titulo || !director || !anio || !genero || !duracion || calificacion === undefined) {
    return res.status(400).json({ error: 'Todos los campos son requeridos: titulo, director, anio, genero, duracion, calificacion' });
  }
  try {
    const result = await pool.query(
      `INSERT INTO peliculas (titulo, director, anio, genero, duracion, calificacion)
       VALUES ($1, $2, $3, $4, $5, $6) RETURNING *`,
      [titulo, director, anio, genero, duracion, calificacion]
    );
    res.status(201).json(result.rows[0]);
  } catch (err) {
    res.status(500).json({ error: 'Error al crear la película' });
  }
});

// PUT /api/peliculas/:id
router.put('/:id', async (req, res) => {
  const { id } = req.params;
  const { titulo, director, anio, genero, duracion, calificacion } = req.body;
  if (!titulo || !director || !anio || !genero || !duracion || calificacion === undefined) {
    return res.status(400).json({ error: 'Todos los campos son requeridos' });
  }
  try {
    const result = await pool.query(
      `UPDATE peliculas SET titulo=$1, director=$2, anio=$3, genero=$4, duracion=$5, calificacion=$6
       WHERE id=$7 RETURNING *`,
      [titulo, director, anio, genero, duracion, calificacion, id]
    );
    if (result.rows.length === 0) return res.status(404).json({ error: 'Película no encontrada' });
    res.json(result.rows[0]);
  } catch (err) {
    res.status(500).json({ error: 'Error al actualizar la película' });
  }
});

// DELETE /api/peliculas/:id
router.delete('/:id', async (req, res) => {
  const { id } = req.params;
  try {
    const result = await pool.query('DELETE FROM peliculas WHERE id = $1 RETURNING *', [id]);
    if (result.rows.length === 0) return res.status(404).json({ error: 'Película no encontrada' });
    res.json({ mensaje: 'Película eliminada correctamente', pelicula: result.rows[0] });
  } catch (err) {
    res.status(500).json({ error: 'Error al eliminar la película' });
  }
});

module.exports = router;
