const express = require('express');
const router = express.Router();
const schemeController = require('../controllers/schemeController');

router.get('/', schemeController.getAllSchemes);
router.post('/ai-fill', schemeController.aiFillProfile);
router.get('/:id', schemeController.getSchemeById);
router.post('/find-eligible', schemeController.findEligibleSchemes);
router.get('/search', schemeController.searchSchemes);
router.get('/filter/state', schemeController.filterByState);
router.get('/filter/category', schemeController.filterByCategory);
router.get('/stats/overview', schemeController.getStats);

module.exports = router;
