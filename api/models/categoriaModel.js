const db = require('../config/db');

//Esse model é responsável pelas operações da tabela categorias no banco de dados.
// Ele possui funções para buscar todas as categorias, criar novas categorias e deletar registros usando queries SQL parametrizadas para maior segurança

const Categoria = {
    buscarTodas: async () => {
        const [rows] = await db.query('SELECT * FROM categorias');
        return rows;
    },
    criar: async (nome, descricao) => {
        const [result] = await db.query(
            'INSERT INTO categorias (nome, descricao) VALUES (?, ?)',
            [nome, descricao]
        );
        return result;
    },
    deletar: async (id) => {
        const [result] = await db.query('DELETE FROM categorias WHERE id = ?', [id]);
        return result;
    }
};

module.exports = Categoria;