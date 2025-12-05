// src/models/bookModel.js
const pool = require('../config/db');

// Este model cuida das operações de banco relacionadas aos livros.

async function listarLivros() {
  const sql = 'SELECT * FROM livros ORDER BY id DESC';
  const [rows] = await pool.execute(sql);
  return rows;
}

async function buscarLivroPorId(id) {
  const sql = 'SELECT * FROM livros WHERE id = ?';
  const [rows] = await pool.execute(sql, [id]);
  return rows[0];
}

async function criarLivro(dados) {
  const sql = `
    INSERT INTO livros
      (titulo, autor, editora, ano_publicacao, data_aquisicao, url_capa)
    VALUES (?, ?, ?, ?, ?, ?)
  `;
  const params = [
    dados.titulo,
    dados.autor,
    dados.editora,
    dados.ano_publicacao,
    dados.data_aquisicao,
    dados.url_capa
  ];
  const [result] = await pool.execute(sql, params);
  return result.insertId;
}

async function atualizarLivro(id, dados) {
  const sql = `
    UPDATE livros
       SET titulo = ?,
           autor = ?,
           editora = ?,
           ano_publicacao = ?,
           data_aquisicao = ?,
           url_capa = ?
     WHERE id = ?
  `;
  const params = [
    dados.titulo,
    dados.autor,
    dados.editora,
    dados.ano_publicacao,
    dados.data_aquisicao,
    dados.url_capa,
    id
  ];
  const [result] = await pool.execute(sql, params);
  return result.affectedRows > 0;
}

async function deletarLivro(id) {
  const sql = 'DELETE FROM livros WHERE id = ?';
  const [result] = await pool.execute(sql, [id]);
  return result.affectedRows > 0;
}

module.exports = {
  listarLivros,
  buscarLivroPorId,
  criarLivro,
  atualizarLivro,
  deletarLivro
};
