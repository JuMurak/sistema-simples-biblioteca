// src/models/userModel.js
const pool = require('../config/db');

// Este model encapsula as operações de banco referentes a usuários.

async function criarUsuarioComTipo(nome, email, senhaHash, tipo) {
  const sql = 'INSERT INTO usuarios (nome, email, senha, tipo) VALUES (?, ?, ?, ?)';
  const params = [nome, email, senhaHash, tipo];
  const [result] = await pool.execute(sql, params);
  return result.insertId;
}

async function buscarUsuarioPorEmail(email) {
  const sql = 'SELECT * FROM usuarios WHERE email = ?';
  const [rows] = await pool.execute(sql, [email]);
  return rows[0];
}

module.exports = {
  criarUsuarioComTipo,
  buscarUsuarioPorEmail
};
