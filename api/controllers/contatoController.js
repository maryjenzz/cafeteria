const Contato = require("../models/contatoModel");

const contatoController = {
  getAll: async (req, res) => {
    try {
      const contatos = await Contato.buscarTodos();
      res.json(contatos);
    } catch (err) {
      res.status(500).json({ error: err.message });
    }
  },

  create: async (req, res) => {
    const { nome, telefone, mensagem } = req.body;

    try {
      const result = await Contato.criar(nome, telefone, mensagem);

      res.json({
        id: result.insertId,
        message: "Mensagem enviada com sucesso!",
      });
    } catch (err) {
      res.status(500).json({ error: err.message });
    }
  },

  delete: async (req, res) => {
    try {
      await Contato.deletar(req.params.id);
      res.json({ message: "Contato removido!" });
    } catch (err) {
      res.status(500).json({ error: err.message });
    }
  },
};

module.exports = contatoController;
