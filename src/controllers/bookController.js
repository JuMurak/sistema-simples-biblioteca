// src/controllers/bookController.js
const {
  listarLivros,
  buscarLivroPorId,
  criarLivro,
  atualizarLivro,
  deletarLivro
} = require('../models/bookModel');

// Este controller é responsável pelo CRUD de livros.
// As rotas que utilizam estas funções são protegidas por isAuth + isFuncionario.

function validarDadosLivro(dados) {
  const erros = [];

  if (!dados.titulo || dados.titulo.trim() === '') {
    erros.push('O título é obrigatório.');
  }

  if (!dados.autor || dados.autor.trim() === '') {
    erros.push('O autor é obrigatório.');
  }

  if (!dados.editora || dados.editora.trim() === '') {
    erros.push('A editora é obrigatória.');
  }

  const ano = parseInt(dados.ano_publicacao, 10);
  if (isNaN(ano) || ano <= 0) {
    erros.push('O ano de publicação deve ser um número maior que zero.');
  }

  const regexData = /^\d{4}-\d{2}-\d{2}$/;
  if (!dados.data_aquisicao || !regexData.test(dados.data_aquisicao)) {
    erros.push('A data de aquisição deve estar no formato YYYY-MM-DD.');
  }

  const regexUrl = /^https?:\/\/.+/;
  if (!dados.url_capa || !regexUrl.test(dados.url_capa)) {
    erros.push('A URL da capa deve começar com http:// ou https://');
  }

  return erros;
}

async function listar(req, res) {
  try {
    const livros = await listarLivros();
    res.render('books/list', { livros, usuario: req.usuario });
  } catch (error) {
    console.error('[bookController.listar] Erro ao listar livros:', error);
    res.status(500).send('Erro ao listar livros.');
  }
}

async function mostrarFormularioNovo(req, res) {
  res.render('books/form', { livro: null, erros: [], usuario: req.usuario });
}

async function criar(req, res) {
  const dados = req.body;
  const erros = validarDadosLivro(dados);

  if (erros.length > 0) {
    return res.render('books/form', { livro: dados, erros, usuario: req.usuario });
  }

  try {
    await criarLivro(dados);
    return res.redirect('/livros');
  } catch (error) {
    console.error('[bookController.criar] Erro ao criar livro:', error);
    return res.status(500).send('Erro ao criar livro.');
  }
}

async function mostrarFormularioEdicao(req, res) {
  const id = req.params.id;

  try {
    const livro = await buscarLivroPorId(id);

    if (!livro) {
      return res.status(404).send('Livro não encontrado.');
    }

    res.render('books/form', { livro, erros: [], usuario: req.usuario });
  } catch (error) {
    console.error('[bookController.mostrarFormularioEdicao] Erro ao buscar livro:', error);
    res.status(500).send('Erro ao buscar livro para edição.');
  }
}

async function atualizar(req, res) {
  const id = req.params.id;
  const dados = req.body;
  const erros = validarDadosLivro(dados);

  if (erros.length > 0) {
    const livro = { ...dados, id };
    return res.render('books/form', { livro, erros, usuario: req.usuario });
  }

  try {
    const livroExistente = await buscarLivroPorId(id);

    if (!livroExistente) {
      return res.status(404).send('Livro não encontrado.');
    }

    const atualizado = await atualizarLivro(id, dados);
    if (!atualizado) {
      return res.status(500).send('Não foi possível atualizar o livro.');
    }

    return res.redirect('/livros');
  } catch (error) {
    console.error('[bookController.atualizar] Erro ao atualizar livro:', error);
    res.status(500).send('Erro ao atualizar livro.');
  }
}

async function remover(req, res) {
  const id = req.params.id;

  try {
    const livroExistente = await buscarLivroPorId(id);

    if (!livroExistente) {
      return res.status(404).send('Livro não encontrado.');
    }

    const removido = await deletarLivro(id);
    if (!removido) {
      return res.status(500).send('Não foi possível remover o livro.');
    }

    return res.redirect('/livros');
  } catch (error) {
    console.error('[bookController.remover] Erro ao remover livro:', error);
    res.status(500).send('Erro ao remover livro.');
  }
}

module.exports = {
  listar,
  mostrarFormularioNovo,
  criar,
  mostrarFormularioEdicao,
  atualizar,
  remover
};
