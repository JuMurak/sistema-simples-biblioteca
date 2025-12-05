// src/routes/routes.js
const express = require('express');
const router = express.Router();

const isAuth = require('../utils/isAuth');
const isFuncionario = require('../utils/isFuncionario');

const authController = require('../controllers/authController');
const bookController = require('../controllers/bookController');
const loanController = require('../controllers/loanController');

// === AUTENTICAÇÃO ===

// Login (público)
router.get('/login', authController.mostrarLogin);
router.post('/login', authController.login);

// Logout (usuário autenticado)
router.get('/logout', isAuth, authController.logout);

// Cadastro de usuários (somente FUNCIONARIO autenticado)
router.get('/usuarios/novo', isAuth, isFuncionario, authController.mostrarRegistro);
router.post('/usuarios/novo', isAuth, isFuncionario, authController.registrar);

// === LIVROS (apenas FUNCIONARIO) ===
router.get('/livros', isAuth, isFuncionario, bookController.listar);
router.get('/livros/novo', isAuth, isFuncionario, bookController.mostrarFormularioNovo);
router.post('/livros/novo', isAuth, isFuncionario, bookController.criar);
router.get('/livros/:id/editar', isAuth, isFuncionario, bookController.mostrarFormularioEdicao);
router.post('/livros/:id/editar', isAuth, isFuncionario, bookController.atualizar);
router.post('/livros/:id/deletar', isAuth, isFuncionario, bookController.remover);

// === EMPRÉSTIMOS (qualquer usuário autenticado) ===
router.get('/emprestimos', isAuth, loanController.listar);
router.get('/emprestimos/novo', isAuth, loanController.mostrarFormularioNovo);
router.post('/emprestimos/novo', isAuth, loanController.criar);
router.post('/emprestimos/:id/renovar', isAuth, loanController.renovar);

// Rota raiz: redireciona com base no tipo de usuário
router.get('/', (req, res) => {
  if (req.cookies && req.cookies.token) {
    try {
      const jwt = require('jsonwebtoken');
      const decoded = jwt.verify(
        req.cookies.token,
        process.env.JWT_SECRET || 'segredo_simples_biblioteca'
      );
      if (decoded.tipo === 'FUNCIONARIO') {
        return res.redirect('/livros');
      } else {
        return res.redirect('/emprestimos');
      }
    } catch (error) {
      res.clearCookie('token');
      return res.redirect('/login');
    }
  }
  return res.redirect('/login');
});

module.exports = router;
