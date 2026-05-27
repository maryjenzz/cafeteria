// Esse é o arquivo principal da API.
// Ele configura o servidor Express, ativa middlewares como CORS e JSON, registra as rotas da aplicação, testa conexão com banco e inicia o servidor na porta configurada no ambiente

const express = require('express');
const cors = require('cors');
require('dotenv').config();
const db = require('./config/db');
const produtoRoutes = require('./routes/produtoRoutes');
const categoriaRoutes = require('./routes/categoriaRoutes');
const depoimentoRoutes = require('./routes/depoimentoRoutes');
const authRoutes = require('./routes/authRoutes');
const authMiddleware = require('./middlewares/authMiddleware');
const contatoRoutes = require('./routes/contatoRoutes');

const app = express();
app.use(cors());
app.use(express.json());
app.use('/api/produtos', produtoRoutes);
app.use('/api/categorias', categoriaRoutes);
app.use('/api/depoimentos', depoimentoRoutes);
app.use('/api/auth', authRoutes);
app.use('/api/contatos', contatoRoutes);

app.get('/teste-db', async (req, res) => {
    try {
        const [rows] = await db.query('SELECT 1 + 1 AS resultado');
        res.send(`Conexão com o banco ativa! Resultado: ${rows[0].resultado}`);
    } catch (err) {
        res.status(500).send('Erro ao conectar no banco: ' + err.message);
    }
});

const PORT = process.env.PORT || 3000;
app.listen(PORT, () => {
    console.log(`Servidor rodando na porta ${PORT}`);
});