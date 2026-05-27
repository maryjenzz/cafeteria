const db = require("../config/db");

const Contato = {
  buscarTodos: async () => {
    const [rows] = await db.query("SELECT * FROM contatos ORDER BY id DESC");
    return rows;
  },

  criar: async (nome, telefone, mensagem) => {
    const [result] = await db.query(
      "INSERT INTO contatos (nome, telefone, mensagem) VALUES (?, ?, ?)",
      [nome, telefone, mensagem],
    );

    return result;
  },

  deletar: async (id) => {
    const [result] = await db.query("DELETE FROM contatos WHERE id = ?", [id]);

    return result;
  },
};

module.exports = Contato;
