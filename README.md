# Sistema de Medidas Pessoais

## 📌 Descrição do Projeto

Este projeto tem como objetivo permitir que usuários cadastrem e armazenem suas medidas corporais em um único sistema, gerando um código de acesso único que pode ser utilizado por e-commerces para consulta dessas informações.

A solução foi desenvolvida seguindo o modelo de arquitetura cliente-servidor, com separação entre frontend e backend, utilizando uma API REST para comunicação entre as camadas.

---

## 🎯 Objetivo

Facilitar o processo de compra online no setor de vestuário, permitindo que usuários reutilizem suas medidas pessoais de forma prática e segura, evitando erros na escolha de tamanhos.

---

## 🧱 Arquitetura do Sistema

O sistema foi desenvolvido utilizando arquitetura em camadas:

* **Frontend (Cliente):** Interface do usuário desenvolvida em React
* **Backend (Servidor):** API REST desenvolvida em Node.js com Express
* **Banco de Dados:** SQLite para persistência dos dados

---

## 🚀 Tecnologias Utilizadas

### Frontend

* React
* Vite
* Axios

### Backend

* Node.js
* Express
* SQLite
* bcrypt (criptografia de senha)
* CORS

---

## 🔐 Segurança

* Senhas armazenadas com criptografia (bcrypt)
* Validação de dados no frontend e backend
* Controle de acesso via login

---

## ⚙️ Funcionalidades

### Usuário

* Cadastro de usuário
* Login e logout

### Medidas

* Cadastro de medidas pessoais:

  * Busto
  * Tórax
  * Cintura
  * Quadril
  * Coxa
  * Número de calçado
* Atualização das medidas
* Exclusão das medidas

### Consulta

* Geração de código único de acesso
* Consulta de medidas via código
* API disponível para integração externa

---

## 🔗 Endpoints da API

### Autenticação

* `POST /auth/register` → Cadastro de usuário
* `POST /auth/login` → Login

### Medidas

* `POST /medidas` → Criar ou atualizar medidas
* `GET /medidas/:codigo` → Buscar medidas por código
* `GET /medidas/usuario/:idUsuario` → Buscar medidas do usuário
* `DELETE /medidas/usuario/:idUsuario` → Excluir medidas

### Usuário

* `GET /usuarios/:id` → Buscar usuário
* `DELETE /usuarios/:id` → Excluir usuário

---

## 💻 Como Executar o Projeto

### Backend

```bash
cd backend
npm install
npm start
```

Servidor rodará em:

```
http://localhost:3001
```

---

### Frontend

```bash
cd frontend
npm install
npm run dev
```

Aplicação rodará em:

```
http://localhost:5173
```

---

## ☁️ Deploy

O sistema pode ser acessado online:

* 🔹 Frontend: https://disciplina-integradora-de-desenvolv-tau.vercel.app/
* 🔹 Backend: https://disciplina-integradora-medidas-backend.onrender.com/

---

## 📂 Organização do Projeto

```
backend/
  src/
    controllers/
    services/
    routes/
    database/

frontend/
  src/
    components/
    pages/
    services/
```

---

## 📊 Requisitos Atendidos

* Cadastro e autenticação de usuários
* Armazenamento seguro de dados
* API REST para integração
* Interface responsiva
* Validação de dados
* Arquitetura cliente-servidor

---

## ⚠️ Limitações

* Utilização de SQLite (não ideal para produção em larga escala)
* Não possui autenticação via token (JWT)
* Interface simplificada para fins acadêmicos

---

## 📚 Aprendizados

Durante o desenvolvimento deste projeto, foram aplicados conceitos de:

* Arquitetura de software
* Desenvolvimento full stack
* APIs REST
* Integração frontend-backend
* Validação e segurança de dados

---

## 👩‍💻 Autora

**Aline Ibaldo Gonçalves**

---

## 📌 Observação

Este projeto foi desenvolvido para fins acadêmicos na Disciplina Integradora de Desenvolvimento de Projeto
