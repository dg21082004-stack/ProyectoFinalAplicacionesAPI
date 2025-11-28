const express = require('express');
const router = express.Router();
const reportes = require('../controllers/reporteController');

router.get('/', reportes.getAll);
router.post('/', reportes.create);

module.exports = router;
