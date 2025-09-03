<h1 align="center"> API RESTful com Node.js, Express e SQLite</h1>

## :memo: Descrição
Esta é uma API RESTful simples, criada para demonstrar o consumo e manipulação de dados em um banco de dados SQLite utilizando Node.js e a biblioteca Express.js.

## :books: Funcionalidades
* <b>Funcionalidade </b>: A API oferece operações CRUD (Create, Read, Update, Delete) básicas para as entidades Produtos e Clientes, conforme os requisitos do projeto.

## :wrench: Tecnologias utilizadas
* Node.js: Ambiente de execução JavaScript.
* Express.js: Framework para construção de aplicações web e APIs.
* SQLite3: Banco de dados leve e sem servidor.

## Estrutura do Projeto
A estrutura de pastas foi organizada para facilitar a separação de responsabilidades:
```
/seu-projeto
|-- /database
|   |-- db.js               # Conexão e inicialização do banco de dados e tabelas.
|-- /routes
|   |-- clientes.js         # Rotas para manipulação da entidade de Clientes.
|   |-- produtos.js         # Rotas para manipulação da entidade de Produtos.
|-- app.js                  # Ponto de entrada da aplicação, onde o servidor é configurado.
|-- package.json            # Gerencia as dependências do projeto.
```

## Instalação e Execução
Para rodar a API em seu ambiente local, siga os passos abaixo:

1. Clone este repositório ou crie a estrutura de arquivos e cole o código fornecido.

2. Abra o terminal na pasta do projeto.

3. Instale as dependências com o seguinte comando:
```
npm install
```
4. Inicie o servidor com o comando:
```
node app.js
```
5. O servidor estará rodando em http://localhost:3000.

## Endpoints da API
A API expõe os seguintes endpoints, que podem ser testados com ferramentas como Postman, Insomnia ou cURL.

Produtos (/produtos)
```
Método	Endpoint	Descrição
POST	/produtos	Cadastra um novo produto. Requer nome e preco.
GET	/produtos	Lista todos os produtos. Aceita o parâmetro de query ?busca= para filtro por nome.
GET	/produtos/:id	Busca um produto específico pelo ID.
```

Clientes (/clientes)
```
Método	Endpoint	Descrição
POST	/clientes	Cadastra um novo cliente. Requer nome e email. O email deve ser único.
GET	/clientes	Lista todos os clientes.
GET	/clientes/:id	Busca um cliente específico pelo ID.
```

## ✅ Checklist do Teste Técnico

- [✅] Criar uma **API em Node.js** usando:

  - Node.js puro (`http`) **ou** qualquer biblioteca HTTP (Express, Fastify, etc.)

- [✅] Utilizar **SQLite** como banco de dados

- [✅] Criar duas tabelas no banco:

  - **produtos** → id, nome, preço, estoque, data de criação
  - **clientes** → id, nome, email, data de criação

- [✅] Implementar rotas de **cadastro**:

  - `POST /produtos` → cadastrar produto
  - `POST /clientes` → cadastrar cliente

- [✅] Implementar rotas de **consulta**:

  - `GET /produtos` → listar produtos (com paginação ou busca simples)
  - `GET /produtos/:id` → buscar produto por ID
  - `GET /clientes` → listar clientes
  - `GET /clientes/:id` → buscar cliente por ID

- [✅] Regras de **validação**:

  - Produto deve ter nome e preço obrigatórios
  - Cliente deve ter nome e email obrigatórios
  - Email de cliente deve ser **único**

- [✅] Entregar junto instruções claras de como rodar a API:
  - Instalação de dependências (`npm install`)
  - Execução do projeto (`npm start`)











