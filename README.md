# Pedidos API

Esta é uma API REST simples desenvolvida em **Node.js** utilizando **Express** e **MongoDB** para gerenciamento de pedidos.

O objetivo do projeto é disponibilizar endpoints para **criar, consultar, listar, atualizar e remover pedidos**, além de possuir **autenticação básica utilizando JWT** para proteção das rotas.

---

# Tecnologias utilizadas

* Node.js
* Express
* MongoDB
* Mongoose
* JSON Web Token (JWT)

---

# Como executar o projeto

### 1. Clonar o repositório

```bash
git clone https://github.com/seuusuario/pedidos-api.git
```

### 2. Entrar na pasta do projeto

```bash
cd pedidos-api
```

### 3. Instalar as dependências

```bash
npm install
```

### 4. Executar o projeto

```bash
node server.js
```

A API será iniciada em:

```
http://localhost:3000
```

---

# Banco de dados

O projeto utiliza **MongoDB local**.

Certifique-se de que o MongoDB esteja rodando na seguinte URL:

```
mongodb://localhost:27017/pedidos
```

---

# Autenticação

A API utiliza **JWT (JSON Web Token)** para autenticação.

Antes de acessar os endpoints protegidos é necessário obter um token através da rota de login.

### Login

POST

```
/login
```

Body (JSON):

```json
{
 "user": "admin",
 "password": "123"
}
```

A resposta retornará um token:

```json
{
 "token": "seu_token_jwt"
}
```

Esse token deve ser enviado no **header Authorization** das requisições:

```
Authorization: Bearer seu_token_jwt
```

---

# Endpoints da API

### Criar pedido

POST

```
/pedido
```

Body:

```json
{
  "numeroPedido": "v10089015vdb-01",
  "valorTotal": 10000,
  "dataCriacao": "2023-07-19T12:24:11.529Z",
  "items": [
    {
      "idItem": "2434",
      "quantidadeItem": 1,
      "valorItem": 1000
    }
  ]
}
```

---

### Listar pedidos

GET

```
/pedido/list
```

---

### Buscar pedido por ID

GET

```
/pedido/:id
```

Exemplo:

```
/pedido/v10089015vdb-01
```

---

### Atualizar pedido

PUT

```
/pedido/:id
```

---

### Remover pedido

DELETE

```
/pedido/:id
```

---

# Testes da API

Os endpoints podem ser testados utilizando ferramentas como:

* Postman
* Insomnia
* Thunder Client (VSCode)

---



# Autor

Ryan Antunes
