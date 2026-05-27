const jwt = require('jsonwebtoken');

module.exports = (req, res, next) => {
    const token = req.headers['authorization'];

    if (!token) return res.status(403).json({ error: 'Nenhum token fornecido.' });

    // O token geralmente vem como "Bearer TOKEN_AQUI", vamos limpar o "Bearer "
    const cleanToken = token.split(' ')[1];

    jwt.verify(cleanToken, process.env.JWT_SECRET, (err, decoded) => {
        if (err) return res.status(500).json({ error: 'Falha ao autenticar o token.' });
        
        req.userId = decoded.id; // Salva o ID do user para uso futuro
        next(); // Pode seguir para o Controller
    });
};