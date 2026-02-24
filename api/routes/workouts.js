const express = require('express');
const router = express.Router();
const pool = require('../db');

// CREATE a new workout
router.post('/', async (req, res, next) => {
  try {
    const { user_id, title, workout_date } = req.body;

    if (!user_id || !title || !workout_date) {
      const error = new Error('Missing required fields: user_id, title, workout_date');
      error.status = 400;
      throw error;
    }

    const result = await pool.query(
      'INSERT INTO workouts (user_id, title, workout_date) VALUES ($1, $2, $3) RETURNING *',
      [user_id, title, workout_date]
    );

    res.status(201).json(result.rows[0]);
  } catch (error) {
    next(error);
  }
});

// READ all workouts for a user
router.get('/user/:user_id', async (req, res, next) => {
  try {
    const { user_id } = req.params;

    const result = await pool.query(
      'SELECT * FROM workouts WHERE user_id = $1 ORDER BY workout_date DESC',
      [user_id]
    );

    res.json(result.rows);
  } catch (error) {
    next(error);
  }
});

// READ a single workout
router.get('/:id', async (req, res, next) => {
  try {
    const { id } = req.params;

    const result = await pool.query(
      'SELECT * FROM workouts WHERE id = $1',
      [id]
    );

    if (result.rows.length === 0) {
      const error = new Error('Workout not found');
      error.status = 404;
      throw error;
    }

    res.json(result.rows[0]);
  } catch (error) {
    next(error);
  }
});

// UPDATE a workout
router.put('/:id', async (req, res, next) => {
  try {
    const { id } = req.params;
    const { title, workout_date } = req.body;

    const result = await pool.query(
      'UPDATE workouts SET title = COALESCE($1, title), workout_date = COALESCE($2, workout_date) WHERE id = $3 RETURNING *',
      [title, workout_date, id]
    );

    if (result.rows.length === 0) {
      const error = new Error('Workout not found');
      error.status = 404;
      throw error;
    }

    res.json(result.rows[0]);
  } catch (error) {
    next(error);
  }
});

// DELETE a workout
router.delete('/:id', async (req, res, next) => {
  try {
    const { id } = req.params;

    const result = await pool.query(
      'DELETE FROM workouts WHERE id = $1 RETURNING *',
      [id]
    );

    if (result.rows.length === 0) {
      const error = new Error('Workout not found');
      error.status = 404;
      throw error;
    }

    res.json({ message: 'Workout deleted successfully', deleted: result.rows[0] });
  } catch (error) {
    next(error);
  }
});

router.post('/full', async (req, res, next) => {
  const client = await pool.connect();

  try {
    const {
      user_id,
      title,
      workout_date,
      duration_seconds,
      note,
      exercises,
    } = req.body;

    if (!user_id || !title || !workout_date) {
      const error = new Error('Missing required fields');
      error.status = 400;
      throw error;
    }

    await client.query('BEGIN');

    // 1️⃣ Insert Workout
    const workoutResult = await client.query(
      `INSERT INTO workouts 
       (user_id, title, workout_date, duration_seconds, note)
       VALUES ($1, $2, $3, $4, $5)
       RETURNING *`,
      [user_id, title, workout_date, duration_seconds, note]
    );

    const workoutId = workoutResult.rows[0].id;

    // 2️⃣ Insert Exercises
    for (const exercise of exercises) {
      const exerciseResult = await client.query(
        `INSERT INTO exercises 
         (workout_id, exercise_name, order_index)
         VALUES ($1, $2, $3)
         RETURNING *`,
        [workoutId, exercise.exercise_name, exercise.order_index]
      );

      const exerciseId = exerciseResult.rows[0].id;

      // 3️⃣ Insert Sets
      for (const set of exercise.sets) {
        await client.query(
          `INSERT INTO sets
           (exercise_id, set_number, weight, weight_unit, reps, order_index)
           VALUES ($1, $2, $3, $4, $5, $6)`,
          [
            exerciseId,
            set.set_number,
            set.weight || null,
            set.weight_unit || 'kg',
            set.reps || null,
            set.order_index,
          ]
        );
      }
    }

    await client.query('COMMIT');

    res.status(201).json({
      message: 'Workout saved successfully',
      workout: workoutResult.rows[0],
    });

  } catch (error) {
    await client.query('ROLLBACK');
    next(error);
  } finally {
    client.release();
  }
});

module.exports = router;