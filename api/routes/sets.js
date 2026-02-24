const express = require('express');
const router = express.Router();
const pool = require('../db');

// CREATE a new set
router.post('/', async (req, res, next) => {
  try {
    const { exercise_id, set_number, weight, weight_unit, reps, order_index } = req.body;

    if (!exercise_id || !set_number) {
      const error = new Error('Missing required fields: exercise_id, set_number');
      error.status = 400;
      throw error;
    }

    const result = await pool.query(
      'INSERT INTO sets (exercise_id, set_number, weight, weight_unit, reps, order_index) VALUES ($1, $2, $3, $4, $5, $6) RETURNING *',
      [exercise_id, set_number, weight || null, weight_unit || 'lbs', reps || null, order_index || 0]
    );

    res.status(201).json(result.rows[0]);
  } catch (error) {
    next(error);
  }
});

// READ all sets for an exercise
router.get('/exercise/:exercise_id', async (req, res, next) => {
  try {
    const { exercise_id } = req.params;

    const result = await pool.query(
      'SELECT * FROM sets WHERE exercise_id = $1 ORDER BY order_index ASC',
      [exercise_id]
    );

    res.json(result.rows);
  } catch (error) {
    next(error);
  }
});

// READ a single set
router.get('/:id', async (req, res, next) => {
  try {
    const { id } = req.params;

    const result = await pool.query(
      'SELECT * FROM sets WHERE id = $1',
      [id]
    );

    if (result.rows.length === 0) {
      const error = new Error('Set not found');
      error.status = 404;
      throw error;
    }

    res.json(result.rows[0]);
  } catch (error) {
    next(error);
  }
});

// UPDATE a set
router.put('/:id', async (req, res, next) => {
  try {
    const { id } = req.params;
    const { set_number, weight, weight_unit, reps, order_index } = req.body;

    const result = await pool.query(
      'UPDATE sets SET set_number = COALESCE($1, set_number), weight = COALESCE($2, weight), weight_unit = COALESCE($3, weight_unit), reps = COALESCE($4, reps), order_index = COALESCE($5, order_index) WHERE id = $6 RETURNING *',
      [set_number, weight, weight_unit, reps, order_index, id]
    );

    if (result.rows.length === 0) {
      const error = new Error('Set not found');
      error.status = 404;
      throw error;
    }

    res.json(result.rows[0]);
  } catch (error) {
    next(error);
  }
});

// DELETE a set
router.delete('/:id', async (req, res, next) => {
  try {
    const { id } = req.params;

    const result = await pool.query(
      'DELETE FROM sets WHERE id = $1 RETURNING *',
      [id]
    );

    if (result.rows.length === 0) {
      const error = new Error('Set not found');
      error.status = 404;
      throw error;
    }

    res.json({ message: 'Set deleted successfully', deleted: result.rows[0] });
  } catch (error) {
    next(error);
  }
});

module.exports = router;