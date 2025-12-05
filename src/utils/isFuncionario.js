// src/utils/isFuncionario.js

// Middleware que restringe o acesso a usuários com tipo FUNCIONARIO.
// É usado nas rotas de gerenciamento de livros e cadastro de usuários.

function isFuncionario(req, res, next) {
  if (!req.usuario || req.usuario.tipo !== 'FUNCIONARIO') {
    return res.status(403).send('Acesso restrito a funcionários.');
  }
  next();
}

module.exports = isFuncionario;
