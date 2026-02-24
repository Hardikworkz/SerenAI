const express = require('express');
const router = express.Router();
const pool = require('../db');

// CREATE a new exercise
router.post('/', async (req, res, next) => {
  try {
    const { workout_id, exercise_name, order_index } = req.body;

    if (!workout_id || !exercise_name) {
      const error = new Error('Missing required fields: workout_id, exercise_name');
      error.status = 400;
      throw error;
    }

    const result = await pool.query(
      'INSERT INTO exercises (workout_id, exercise_name, order_index) VALUES ($1, $2, $3) RETURNING *',
      [workout_id, exercise_name, order_index || 0]
    );

    res.status(201).json(result.rows[0]);
  } catch (error) {
    next(error);
  }
});

// READ all exercises for a workout
router.get('/workout/:workout_id', async (req, res, next) => {
  try {
    const { workout_id } = req.params;

    const result = await pool.query(
      'SELECT * FROM exercises WHERE workout_id = $1 ORDER BY order_index ASC',
      [workout_id]
    );

    res.json(result.rows);
  } catch (error) {
    next(error);
  }
});

// READ a single exercise
router.get('/:id', async (req, res, next) => {
  try {
    const { id } = req.params;

    const result = await pool.query(
      'SELECT * FROM exercises WHERE id = $1',
      [id]
    );

    if (result.rows.length === 0) {
      const error = new Error('Exercise not found');
      error.status = 404;
      throw error;
    }

    res.json(result.rows[0]);
  } catch (error) {
    next(error);
  }
});

// UPDATE an exercise
router.put('/:id', async (req, res, next) => {
  try {
    const { id } = req.params;
    const { exercise_name, order_index } = req.body;

    const result = await pool.query(
      'UPDATE exercises SET exercise_name = COALESCE($1, exercise_name), order_index = COALESCE($2, order_index) WHERE id = $3 RETURNING *',
      [exercise_name, order_index, id]
    );

    if (result.rows.length === 0) {
      const error = new Error('Exercise not found');
      error.status = 404;
      throw error;
    }

    res.json(result.rows[0]);
  } catch (error) {
    next(error);
  }
});

// DELETE an exercise
router.delete('/:id', async (req, res, next) => {
  try {
    const { id } = req.params;

    const result = await pool.query(
      'DELETE FROM exercises WHERE id = $1 RETURNING *',
      [id]
    );

    if (result.rows.length === 0) {
      const error = new Error('Exercise not found');
      error.status = 404;
      throw error;
    }

    res.json({ message: 'Exercise deleted successfully', deleted: result.rows[0] });
  } catch (error) {
    next(error);
  }
});

module.exports = router;