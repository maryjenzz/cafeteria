// Esse middleware protege rotas privadas da API.
// Ele verifica se o token JWT enviado pelo usuário é válido antes de permitir acesso ao controller

const jwt = require('jsonwebtoken');

// Ele verifica se o token foi enviado, remove o prefixo Bearer, valida o token usando a chave secreta e, se estiver correto, libera acesso à rota usando next().

module.exports = (req, res, next) => {
    const token = req.headers['authorization'];

    if (!token) return res.status(403).json({ error: 'Nenhum token fornecido.' });

    const cleanToken = token.split(' ')[1];

    jwt.verify(cleanToken, process.env.JWT_SECRET, (err, decoded) => {
        if (err) return res.status(500).json({ error: 'Falha ao autenticar o token.' });
        
        req.userId = decoded.id; // Salva o ID do user para uso futuro
        next(); 
    });
};