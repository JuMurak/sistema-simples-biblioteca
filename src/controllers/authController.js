// src/controllers/authController.js
const bcrypt = require('bcrypt');
const jwt = require('jsonwebtoken');
const { criarUsuarioComTipo, buscarUsuarioPorEmail } = require('../models/userModel');

const SALT_ROUNDS = 10;

// Este controller é responsável pelo fluxo de login, logout e cadastro de usuários.

async function mostrarRegistro(req, res) {
  // Tela para funcionário cadastrar um novo usuário.
  res.render('auth/register', { erro: null, usuario: req.usuario });
}

async function registrar(req, res) {
  const { nome, email, senha, tipo } = req.body;

  if (!nome || !email || !senha) {
    return res.render('auth/register', {
      erro: 'Nome, e-mail e senha são obrigatórios.',
      usuario: req.usuario
    });
  }

  const tipoNormalizado = tipo === 'FUNCIONARIO' ? 'FUNCIONARIO' : 'USUARIO';

  try {
    const usuarioExistente = await buscarUsuarioPorEmail(email);
    if (usuarioExistente) {
      return res.render('auth/register', {
        erro: 'Já existe um usuário com este e-mail.',
        usuario: req.usuario
      });
    }

    const senhaHash = await bcrypt.hash(senha, SALT_ROUNDS);

    await criarUsuarioComTipo(nome, email, senhaHash, tipoNormalizado);

    // Após o cadastro, permanece na área interna, voltando para a tela de empréstimos.
    return res.redirect('/emprestimos');
  } catch (error) {
    console.error('[authController.registrar] Erro ao registrar usuário:', error);
    return res.render('auth/register', {
      erro: 'Erro ao registrar usuário.',
      usuario: req.usuario
    });
  }
}

async function mostrarLogin(req, res) {
  // Exibe a tela de login.
  res.render('auth/login', { erro: null });
}

async function login(req, res) {
  const { email, senha } = req.body;

  if (!email || !senha) {
    return res.render('auth/login', { erro: 'E-mail e senha são obrigatórios.' });
  }

  try {
    const usuario = await buscarUsuarioPorEmail(email);

    if (!usuario) {
      return res.render('auth/login', { erro: 'Credenciais inválidas.' });
    }

    const senhaConfere = await bcrypt.compare(senha, usuario.senha);
    if (!senhaConfere) {
      return res.render('auth/login', { erro: 'Credenciais inválidas.' });
    }

    const payload = {
      id: usuario.id,
      nome: usuario.nome,
      email: usuario.email,
      tipo: usuario.tipo
    };

    const token = jwt.sign(payload, process.env.JWT_SECRET || 'segredo_simples_biblioteca', {
      expiresIn: '1h'
    });

    res.cookie('token', token, { httpOnly: true });

    if (usuario.tipo === 'FUNCIONARIO') {
      return res.redirect('/livros');
    } else {
      return res.redirect('/emprestimos');
    }
  } catch (error) {
    console.error('[authController.login] Erro ao autenticar usuário:', error);
    return res.render('auth/login', { erro: 'Erro ao autenticar usuário.' });
  }
}

function logout(req, res) {
  // Remove o cookie e retorna para a tela de login.
  res.clearCookie('token');
  res.redirect('/login');
}

module.exports = {
  mostrarRegistro,
  registrar,
  mostrarLogin,
  login,
  logout
};
