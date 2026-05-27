const express = require('express');
const router = express.Router();
const produtoController = require('../controllers/produtoController');

// Define as rotas e liga aos métodos do controller
router.get('/', produtoController.getAll);
router.post('/', produtoController.create);
router.delete('/:id', produtoController.delete);

module.exports = router;