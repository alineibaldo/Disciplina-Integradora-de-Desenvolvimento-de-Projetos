# 📏 Sistema de Medidas Pessoais

Projeto desenvolvido para a disciplina integradora do curso de **Análise e Desenvolvimento de Sistemas**.

## 📌 Descrição

O sistema tem como objetivo permitir que usuários cadastrem suas medidas corporais em um único lugar e gerem um **código de acesso** para consulta dessas informações.

Esse código pode ser utilizado por sistemas externos, como e-commerces, facilitando a escolha de roupas com base nas medidas reais do usuário.

---

## 🚀 Funcionalidades

* Cadastro de usuário
* Login de usuário
* Cadastro de medidas pessoais:

  * Busto
  * Tórax
  * Cintura
  * Quadril
  * Coxa
  * Número de calçado
* Geração de código único para acesso às medidas
* Consulta de medidas por código (sem necessidade de login)
* Validação de campos obrigatórios
* Logout

---

## 🛠️ Tecnologias utilizadas

### Frontend

* React
* Vite
* Axios

### Backend

* Node.js
* Express

### Outros

* Git e GitHub
* Armazenamento em memória (dados não persistentes)

---

## 📂 Estrutura do projeto

```
backend/
  data/
  routes/
  server.js

frontend/
  src/
  index.html

docs/
```

---

## ▶️ Como executar o projeto

### 🔹 Backend

```bash
cd backend
npm install
npm start
```

Servidor rodando em:

```
http://localhost:3001
```

---

### 🔹 Frontend

```bash
cd frontend
npm install
npm run dev
```

Acesse no navegador:

```
http://localhost:5173
```

---

## 🧪 Como testar

1. Cadastre um usuário
2. Faça login
3. Cadastre suas medidas
4. Copie o código gerado
5. Acesse a tela de consulta
6. Busque pelo código

---

## ⚠️ Observações

* Os dados são armazenados em memória, sendo apagados ao reiniciar o servidor.
* A persistência em banco de dados será implementada em etapas futuras.
* Este projeto representa uma entrega parcial da Fase 2.

---

## 📅 Roadmap futuro

* Integração com banco de dados (PostgreSQL)
* Deploy da aplicação (Vercel e Render)
* Implementação de exclusão de dados
* Melhorias na interface do usuário
* Documentação da API

---

## 👩‍💻 Autora

**Aline Ibaldo Gonçalves**



---
