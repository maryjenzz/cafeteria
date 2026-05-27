const db = require('../config/db');

const Depoimento = {
    buscarTodos: async () => {
        const [rows] = await db.query('SELECT * FROM depoimentos ORDER BY data_postagem DESC');
        return rows;
    },
    criar: async (dados) => {
        const { nome_cliente, comentario, estrelas } = dados;
        const [result] = await db.query(
            'INSERT INTO depoimentos (nome_cliente, comentario, estrelas) VALUES (?, ?, ?)',
            [nome_cliente, comentario, estrelas]
        );
        return result;
    },
    deletar: async (id) => {
        return await db.query('DELETE FROM depoimentos WHERE id = ?', [id]);
    }
};

module.exports = Depoimento;