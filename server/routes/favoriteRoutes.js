const express = require('express');
const router = express.Router();
const favoriteController = require('../controllers/favoriteController');

router.get('/', favoriteController.getFavorites);
router.post('/add', favoriteController.addFavorite);
router.post('/remove', favoriteController.removeFavorite);
router.get('/check', favoriteController.isFavorited);

module.exports = router;
