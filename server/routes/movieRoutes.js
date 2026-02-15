const express = require('express');
const { searchMovies } = require('../controllers/movieController');

const router = express.Router();

// GET /api/movies?search=movieName
router.get('/', searchMovies);

module.exports = router;
