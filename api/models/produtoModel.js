const db = require('../config/db');

const Produto = {
    buscarTodos: async () => {
        const [rows] = await db.query(`
            SELECT produtos.*, categorias.nome AS categoria_nome 
            FROM produtos 
            LEFT JOIN categorias ON produtos.categoria_id = categorias.id
        `);
        return rows;
    },
    criar: async (dados) => {
        const { nome, preco, descricao, imagem, categoria_id } = dados;
        const [result] = await db.query(
            'INSERT INTO produtos (nome, preco, descricao, imagem, categoria_id) VALUES (?, ?, ?, ?, ?)',
            [nome, preco, descricao, imagem, categoria_id]
        );
        return result;
    },
    deletar: async (id) => {
        return await db.query('DELETE FROM produtos WHERE id = ?', [id]);
    }
};

module.exports = Produto;