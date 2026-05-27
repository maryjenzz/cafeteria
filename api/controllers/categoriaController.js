const Categoria = require('../models/categoriaModel');

// Esse controller gerencia as categorias do sistema
// Ele possui funções para listar, criar e deletar categorias
// As funções usam o model Categoria para acessar o banco de dados e retornam respostas em JSON para a API
const categoriaController = {
    getAll: async (req, res) => {
        try {
            const categorias = await Categoria.buscarTodas();
            res.json(categorias);
        } catch (err) {
            res.status(500).json({ error: err.message });
        }
    },

    create: async (req, res) => {
        const { nome, descricao } = req.body;
        try {
            const result = await Categoria.criar(nome, descricao);
            res.json({ id: result.insertId, message: 'Categoria criada com sucesso!' });
        } catch (err) {
            res.status(500).json({ error: err.message });
        }
    },

    delete: async (req, res) => {
        try {
            await Categoria.deletar(req.params.id);
            res.json({ message: 'Categoria removida!' });
        } catch (err) {
            res.status(500).json({ error: 'Erro ao deletar categoria.' });
        }
    }
};

module.exports = categoriaController;