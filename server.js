// server.js
const path = require('path');

// Carrega as variáveis de ambiente do arquivo .env na raiz do projeto
require('dotenv').config({ path: path.join(__dirname, '.env') });

// Importa a aplicação configurada (Express)
const app = require('./src/config/app');

// Define a porta e inicia o servidor HTTP
const PORT = process.env.PORT || 3000;

app.listen(PORT, () => {
  console.log(`Servidor rodando em http://localhost:${PORT}`);
});
