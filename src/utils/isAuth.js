// src/utils/isAuth.js
const jwt = require('jsonwebtoken');

// Middleware que garante que o usuário esteja autenticado.
// O token JWT é lido do cookie "token" e validado com o segredo da aplicação.

function isAuth(req, res, next) {
  const token = req.cookies.token;

  if (!token) {
    return res.redirect('/login');
  }

  try {
    const decoded = jwt.verify(token, process.env.JWT_SECRET || 'segredo_simples_biblioteca');
    req.usuario = decoded;
    next();
  } catch (error) {
    console.error('[isAuth] Token inválido ou expirado:', error.message);
    res.clearCookie('token');
    return res.redirect('/login');
  }
}

module.exports = isAuth;
