const express = require('express');
const router = express.Router();
const materiales = require('../controllers/materialController');

router.get('/', materiales.getAll);
router.post('/', materiales.create);

module.exports = router;
