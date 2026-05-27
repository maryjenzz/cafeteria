const Usuario = require('../models/usuarioModel');
const bcrypt = require('bcrypt');
const jwt = require('jsonwebtoken');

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