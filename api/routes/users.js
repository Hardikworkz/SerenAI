const express = require('express');
const router = express.Router();
const pool = require('../db');

// CREATE a new user
router.post('/', async (req, res, next) => {
  try {
    const { username, email } = req.body;

    if (!username || !email) {
      const error = new Error('Missing required fields: username, email');
      error.status = 400;
      throw error;
    }

    const result = await pool.query(
      'INSERT INTO users (username, email) VALUES ($1, $2) RETURNING *',
      [username, email]
    );

    res.status(201).json(result.rows[0]);
  } catch (error) {
    next(error);
  }
});

// READ all users
router.get('/', async (req, res, next) => {
  try {
    const result = await pool.query('SELECT * FROM users');
    res.json(result.rows);
  } catch (error) {
    next(error);
  }
});

// READ a single user
router.get('/:id', async (req, res, next) => {
  try {
    const { id } = req.params;

    const result = await pool.query(
      'SELECT * FROM users WHERE id = $1',
      [id]
    );

    if (result.rows.length === 0) {
      const error = new Error('User not found');
      error.status = 404;
      throw error;
    }

    res.json(result.rows[0]);
  } catch (error) {
    next(error);
  }
});

module.exports = router;