// src/controllers/loanController.js
const {
  listarEmprestimosPorUsuario,
  buscarEmprestimoPorId,
  criarEmprestimo,
  renovarEmprestimo
} = require('../models/loanModel');

const { listarLivros, buscarLivroPorId } = require('../models/bookModel');

// Este controller é responsável pelo fluxo de empréstimo e renovação.
// Qualquer usuário autenticado pode acessar estas rotas.
// A lógica garante que somente o próprio usuário manipula seus empréstimos.

async function listar(req, res) {
  try {
    const usuarioId = req.usuario.id;
    const emprestimos = await listarEmprestimosPorUsuario(usuarioId);
    res.render('loans/list', { emprestimos, usuario: req.usuario });
  } catch (error) {
    console.error('[loanController.listar] Erro ao listar empréstimos:', error);
    res.status(500).send('Erro ao listar empréstimos.');
  }
}

async function mostrarFormularioNovo(req, res) {
  try {
    const livros = await listarLivros();
    res.render('loans/form', {
      livros,
      erro: null,
      usuario: req.usuario
    });
  } catch (error) {
    console.error('[loanController.mostrarFormularioNovo] Erro ao carregar livros:', error);
    res.status(500).send('Erro ao carregar dados para empréstimo.');
  }
}

async function criar(req, res) {
  const usuarioId = req.usuario.id;
  const { livro_id, data_devolucao_prevista } = req.body;

  if (!livro_id || !data_devolucao_prevista) {
    const livros = await listarLivros();
    return res.render('loans/form', {
      livros,
      erro: 'Livro e data de devolução prevista são obrigatórios.',
      usuario: req.usuario
    });
  }

  try {
    const livro = await buscarLivroPorId(livro_id);
    if (!livro) {
      const livros = await listarLivros();
      return res.render('loans/form', {
        livros,
        erro: 'Livro selecionado não foi encontrado.',
        usuario: req.usuario
      });
    }

    const hoje = new Date();
    const dataEmprestimo = hoje.toISOString().slice(0, 10);

    await criarEmprestimo(usuarioId, livro_id, dataEmprestimo, data_devolucao_prevista);

    return res.redirect('/emprestimos');
  } catch (error) {
    console.error('[loanController.criar] Erro ao criar empréstimo:', error);
    res.status(500).send('Erro ao criar empréstimo.');
  }
}

async function renovar(req, res) {
  const emprestimoId = req.params.id;
  const usuarioId = req.usuario.id;

  try {
    const emprestimo = await buscarEmprestimoPorId(emprestimoId);

    if (!emprestimo) {
      return res.status(404).send('Empréstimo não encontrado.');
    }

    if (emprestimo.usuario_id !== usuarioId) {
      return res.status(403).send('O usuário não pode renovar empréstimos de outra pessoa.');
    }

    const renovado = await renovarEmprestimo(emprestimoId);
    if (!renovado) {
      return res.status(500).send('Não foi possível renovar o empréstimo.');
    }

    return res.redirect('/emprestimos');
  } catch (error) {
    console.error('[loanController.renovar] Erro ao renovar empréstimo:', error);
    res.status(500).send('Erro ao renovar empréstimo.');
  }
}

module.exports = {
  listar,
  mostrarFormularioNovo,
  criar,
  renovar
};
