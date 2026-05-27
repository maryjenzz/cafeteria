const Depoimento = require('../models/depoimentoModel');

const depoimentoController = {
    getAll: async (req, res) => {
        try {
            const depoimentos = await Depoimento.buscarTodos();
            res.json(depoimentos);
        } catch (err) {
            res.status(500).json({ error: err.message });
        }
    },

    create: async (req, res) => {
        try {
            const result = await Depoimento.criar(req.body);
            res.json({ id: result.insertId, message: 'Depoimento enviado!' });
        } catch (err) {
            res.status(500).json({ error: err.message });
        }
    },

    delete: async (req, res) => {
        try {
            await Depoimento.deletar(req.params.id);
            res.json({ message: 'Depoimento excluído!' });
        } catch (err) {
            res.status(500).json({ error: err.message });
        }
    }
};

module.exports = depoimentoController;