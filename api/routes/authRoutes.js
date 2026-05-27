const express = require('express');
const router = express.Router();
const authController = require('../controllers/authController');

router.post('/register', authController.register);
router.post('/login', authController.login);

module.exports = router;

// Esse arquivo define as rotas de autenticação da API.
// A rota /register chama o método de cadastro e a rota /login chama o método de autenticação do controller.
