// src/models/loanModel.js
const pool = require('../config/db');

// Este model cuida das operações de banco relacionadas aos empréstimos de livros.

async function listarEmprestimosPorUsuario(usuarioId) {
  const sql = `
    SELECT e.id,
           e.usuario_id,
           e.livro_id,
           e.data_emprestimo,
           e.data_devolucao_prevista,
           e.renovacoes,
           l.titulo AS titulo_livro,
           l.autor  AS autor_livro
      FROM emprestimos e
      JOIN livros l ON l.id = e.livro_id
     WHERE e.usuario_id = ?
     ORDER BY e.data_emprestimo DESC
  `;
  const [rows] = await pool.execute(sql, [usuarioId]);
  return rows;
}

async function buscarEmprestimoPorId(id) {
  const sql = 'SELECT * FROM emprestimos WHERE id = ?';
  const [rows] = await pool.execute(sql, [id]);
  return rows[0];
}

async function criarEmprestimo(usuarioId, livroId, dataEmprestimo, dataPrevista) {
  const sql = `
    INSERT INTO emprestimos
      (usuario_id, livro_id, data_emprestimo, data_devolucao_prevista)
    VALUES (?, ?, ?, ?)
  `;
  const params = [usuarioId, livroId, dataEmprestimo, dataPrevista];
  const [result] = await pool.execute(sql, params);
  return result.insertId;
}

async function renovarEmprestimo(id) {
  const sql = `
    UPDATE emprestimos
       SET data_devolucao_prevista = DATE_ADD(data_devolucao_prevista, INTERVAL 7 DAY),
           renovacoes = renovacoes + 1
     WHERE id = ?
  `;
  const [result] = await pool.execute(sql, [id]);
  return result.affectedRows > 0;
}

module.exports = {
  listarEmprestimosPorUsuario,
  buscarEmprestimoPorId,
  criarEmprestimo,
  renovarEmprestimo
};
