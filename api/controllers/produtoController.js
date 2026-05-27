const Produto = require('../models/produtoModel');

// Esse controller gerencia os produtos do sistema
// Ele possui funções para listar, criar e excluir produtos

const produtoController = {
    getAll: async (req, res) => {
        try {
            const produtos = await Produto.buscarTodos();
            res.json(produtos);
        } catch (err) {
            res.status(500).json({ error: err.message });
        }
    },

    create: async (req, res) => {
        try {
            const result = await Produto.criar(req.body);
            res.json({ id: result.insertId, message: 'Produto cadastrado!' });
        } catch (err) {
            res.status(500).json({ error: err.message });
        }
    },

    delete: async (req, res) => {
        try {
            await Produto.deletar(req.params.id);
            res.json({ message: 'Produto removido com sucesso!' });
        } catch (err) {
            res.status(500).json({ error: err.message });
        }
    }
};

module.exports = produtoController;