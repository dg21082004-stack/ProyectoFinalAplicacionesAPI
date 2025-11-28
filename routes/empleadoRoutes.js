const express = require('express');
const router = express.Router();
const empleados = require('../controllers/empleadoController');

router.get('/', empleados.getAll);
router.post('/', empleados.create);

module.exports = router;
