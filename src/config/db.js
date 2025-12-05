// src/config/db.js
const mysql = require('mysql2/promise');

// Este módulo centraliza a configuração do pool de conexões com o MySQL.
// As credenciais são obtidas do arquivo .env.

const pool = mysql.createPool({
  host: process.env.DB_HOST || 'localhost',
  user: process.env.DB_USER || 'root',
  password: process.env.DB_PASSWORD || '',
  database: process.env.DB_NAME || 'biblioteca_dsw'
});

module.exports = pool;
