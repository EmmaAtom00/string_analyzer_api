const express = require('express');
const router = express.Router();
const controller = require('../controllers/string.controller');

router.get('/filter-by-natural-language', controller.filterByNaturalLanguage);
router.get('/', controller.getAllStringsWithFilters);
router.post('/', controller.createString);
router.get('/:string_value', controller.getStringByValue);
router.delete('/:string_value', controller.deleteString);

module.exports = router;
