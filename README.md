# Sistema Simples de Biblioteca

Disciplina: Desenvolvimento de Sistemas Web 2
Professor: André Luís Bordignon  
Aluno(a): Juliana Murakami  

---

## Descrição do Projeto

Sistema desenvolvido em Node.js para gerenciamento de uma biblioteca, estruturado em arquitetura MVC e integrado a um banco MySQL.  
A aplicação permite cadastro de leitores, funcionários e livros, além de registrar empréstimos, devoluções e renovações com controle de estoque.  
Inclui autenticação por meio de JSON Web Token (JWT) e criptografia de senha utilizando bcrypt, garantindo segurança no acesso e armazenamento de credenciais.  
As operações utilizam validação de dados com Joi, tratamento de erros e atualização automática de informações relevantes.

---

## Funcionalidades

- Autenticação de usuários com JWT  
- Criptografia de senhas utilizando bcrypt  
- Cadastro e listagem de leitores, funcionários e livros  
- Controle de estoque de livros  
- Registro de empréstimos  
- Devolução com atualização de estoque  
- Renovação de empréstimos  
- Validações com Joi  
- Tratamento de erros e uso de transações quando necessário  

---

## Tecnologias

Node.js, Express, MySQL, EJS, Joi, Dotenv, JWT, bcrypt.

---

## Estrutura do Projeto (MVC)

app/  
  controllers/  
  models/  
  routes/  
  views/  
config/  
database/  
public/  
server.js  
package.json  

---

## Configuração do Banco de Dados

O projeto inclui o arquivo `database/biblioteca_dsw.sql`.  
Para criar o banco no MySQL Workbench:

1. Abrir Workbench  
2. Ir em **Server > Data Import**  
3. Selecionar o arquivo: `database/biblioteca_dsw.sql`  
4. Criar o schema com o nome: `biblioteca_dsw`  
5. Importar as tabelas  

As tabelas criadas incluem: `usuarios`, `livros`, `emprestimos`.

---

## Variáveis de Ambiente (.env)

Criar o arquivo `.env` na raiz:

DB_HOST=localhost  
DB_USER=root  
DB_PASSWORD=sua_senha  
DB_NAME=biblioteca_dsw  
DB_PORT=3306  
JWT_SECRET=uma_chave_segura_para_tokens  

---

## Instalação

npm install

---

## Execução

npm start  
Acessar: http://localhost:3000

