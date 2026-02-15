const express = require('express');
const {
  getFavorites,
  addFavorite,
  removeFavorite,
} = require('../controllers/favoriteController');

const router = express.Router();

// GET /api/favorites - Get all favorite movies
router.get('/', getFavorites);

// POST /api/favorites - Add movie to favorites
router.post('/', addFavorite);

// DELETE /api/favorites/:id - Delete movie by ID
router.delete('/:id', removeFavorite);

module.exports = router;
