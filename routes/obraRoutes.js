const express = require('express');
const router = express.Router();
const obras = require('../controllers/obraController');

router.get('/', obras.getAll);
router.post('/', obras.create);

module.exports = router;
