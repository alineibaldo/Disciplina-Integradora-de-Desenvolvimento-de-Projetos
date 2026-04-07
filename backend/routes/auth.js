const express = require("express");
const router = express.Router();

const { usuarios } = require("../data/store");

router.post("/register", (req, res) => {
  const { nome, sobrenome, email, senha } = req.body;

  if (!nome || !sobrenome || !email || !senha) {
    return res.status(400).json({
      message: "Todos os campos são obrigatórios."
    });
  }

  const emailJaExiste = usuarios.find((usuario) => usuario.email === email);

  if (emailJaExiste) {
    return res.status(409).json({
      message: "E-mail já cadastrado."
    });
  }

  const novoUsuario = {
    id: usuarios.length + 1,
    nome,
    sobrenome,
    email,
    senha
  };

  usuarios.push(novoUsuario);

  return res.status(201).json({
    message: "Usuário cadastrado com sucesso.",
    usuario: {
      id: novoUsuario.id,
      nome: novoUsuario.nome,
      sobrenome: novoUsuario.sobrenome,
      email: novoUsuario.email
    }
  });
});

router.post("/login", (req, res) => {
  const { email, senha } = req.body;

  if (!email || !senha) {
    return res.status(400).json({
      message: "E-mail e senha são obrigatórios."
    });
  }

  const usuario = usuarios.find(
    (item) => item.email === email && item.senha === senha
  );

  if (!usuario) {
    return res.status(401).json({
      message: "Credenciais inválidas."
    });
  }

  return res.status(200).json({
    message: "Login realizado com sucesso.",
    usuario: {
      id: usuario.id,
      nome: usuario.nome,
      sobrenome: usuario.sobrenome,
      email: usuario.email
    }
  });
});

module.exports = router;