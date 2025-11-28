const express = require('express');
const router = express.Router();
const clientes = require('../controllers/clienteController');

router.get('/', clientes.getAll);
router.post('/', clientes.create);

module.exports = router;
