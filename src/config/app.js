// src/config/app.js
const express = require('express');
const path = require('path');
const cookieParser = require('cookie-parser');
const routes = require('../routes/routes');

// Cria a instância principal da aplicação Express
const app = express();

// Configura EJS como motor de views
app.set('view engine', 'ejs');
// Define a pasta onde as views estão localizadas
app.set('views', path.join(__dirname, '..', 'views'));

// Habilita leitura de dados enviados por formulários HTML
app.use(express.urlencoded({ extended: true }));

// Habilita leitura de JSON no corpo de requisições (se necessário)
app.use(express.json());

// Habilita leitura de cookies enviados pelo navegador
app.use(cookieParser());

// Registra o arquivo de rotas principal
app.use('/', routes);

// Middleware para tratar rotas não encontradas (404)
app.use((req, res, next) => {
  res.status(404).send('Página não encontrada.');
});

// Middleware genérico para tratar erros de aplicação
app.use((err, req, res, next) => {
  console.error('[Erro no servidor]', err);
  res.status(500).send('Erro interno no servidor.');
});

module.exports = app;
