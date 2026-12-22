const express = require('express');
const router = express.Router();
const pool = require('../db/config');

router.get('/', async (req, res) => {
  try {
    const result = await pool.query('SELECT * FROM books ORDER BY year');
    res.json(result.rows);
  } catch (error) {
    console.error('Error fetching books:', error);
    res.status(500).json({ error: 'Could not fetch books' });
  }
});

module.exports = router;
