const db = require('../config/db');

// Esse model gerencia os usuários no banco de dados.
// Ele possui uma função para buscar usuário pelo email durante o login e outra para cadastrar usuários.
// As queries utilizam placeholders para segurança contra SQL Injection, e a senha armazenada já vem criptografada pelo bcrypt
const Usuario = {
    buscarPorEmail: async (email) => {
        const [rows] = await db.query('SELECT * FROM usuarios WHERE email = ?', [email]);
        return rows[0];
    },
    criar: async (nome, email, senhaHash) => {
        const [result] = await db.query(
            'INSERT INTO usuarios (nome, email, senha) VALUES (?, ?, ?)',
            [nome, email, senhaHash]
        );
        return result;
    }
};

module.exports = Usuario;