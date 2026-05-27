const express = require('express');
const router = express.Router();
const categoriaController = require('../controllers/categoriaController');

router.get('/', categoriaController.getAll);
router.post('/', categoriaController.create);
router.delete('/:id', categoriaController.delete);

module.exports = router;

// Esse arquivo define as rotas da API de categorias.
// A rota GET lista categorias, a POST cria novas categorias e a DELETE remove categorias pelo ID.
