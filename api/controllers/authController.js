// Importações
const Usuario = require('../models/usuarioModel'); // Importa o model responsável por acessar o banco de dados.
const bcrypt = require('bcrypt'); // Importa o bcrypt, usado para criptografar senhas.
const jwt = require('jsonwebtoken'); // Importa o JWT (JSON Web Token). Serve para criar um token de autenticação após o login.

// Esse controller gerencia autenticação de usuários

// No cadastro, ele recebe os dados, criptografa a senha usando bcrypt e salva no banco
const authController = {
    register: async (req, res) => {
        const { nome, email, senha } = req.body;
        try {
            const salt = await bcrypt.genSalt(10);
            const senhaHash = await bcrypt.hash(senha, salt);
            
            await Usuario.criar(nome, email, senhaHash);
            res.json({ message: 'Admin registrado!' });
        } catch (err) {
            res.status(500).json({ error: 'Erro ao registrar usuário.' });
        }
    },

    // No login, ele busca o usuário pelo email, compara a senha digitada com a senha criptografada e, se estiver correta, gera um token JWT para autenticação das rotas protegidas.
    login: async (req, res) => {
        const { email, senha } = req.body;
        try {
            const user = await Usuario.buscarPorEmail(email);
            if (!user) return res.status(401).json({ error: 'E-mail não encontrado.' });

            const senhaValida = await bcrypt.compare(senha, user.senha);
            if (!senhaValida) return res.status(401).json({ error: 'Senha inválida.' });

            const token = jwt.sign({ id: user.id }, process.env.JWT_SECRET, { expiresIn: '1d' });
            res.json({ auth: true, token, nome: user.nome });
        } catch (err) {
            res.status(500).json({ error: err.message });
        }
    }
};

module.exports = authController;