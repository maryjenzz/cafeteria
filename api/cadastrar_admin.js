const bcrypt = require('bcrypt');
const db = require('./config/db');

//Esse script cria o primeiro administrador do sistema diretamente no banco de dados.
// Ele usa bcrypt para criptografar a senha antes de salvar, executa uma query INSERT usando placeholders para segurança e exibe mensagens de sucesso ou erro no terminal

async function criarPrimeiroAdmin() {
    const nome = "Admin";
    const email = "admin@cafe.com";
    const senhaPura = "123456"; 

    const salt = await bcrypt.genSalt(10);
    const senhaHash = await bcrypt.hash(senhaPura, salt);

    try {
        await db.query(
            'INSERT INTO usuarios (nome, email, senha) VALUES (?, ?, ?)',
            [nome, email, senhaHash]
        );
        console.log("✅ Usuário Admin criado com sucesso!");
        process.exit();
    } catch (err) {
        console.error("❌ Erro ao criar:", err.message);
        process.exit();
    }
}

criarPrimeiroAdmin();