const {
  criarUsuario,
  buscarUsuarioPorEmail,
  validarLogin
} = require("../services/authService");

async function register(req, res) {
  try {
    const { nome, sobrenome, email, senha } = req.body;

    if (!nome || !sobrenome || !email || !senha) {
      return res.status(400).json({
        message: "Todos os campos do cadastro são obrigatórios."
      });
    }

    if (senha.length < 8) {
      return res.status(400).json({
        message: "A senha deve ter no mínimo 8 caracteres."
      });
    }

    const emailValido = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

    if (!emailValido.test(email)) {
      return res.status(400).json({
        message: "E-mail inválido."
      });
    }

    const usuarioExistente = await buscarUsuarioPorEmail(email);

    if (usuarioExistente) {
      return res.status(409).json({
        message: "E-mail já cadastrado."
      });
    }

    const usuario = await criarUsuario({ nome, sobrenome, email, senha });

    return res.status(201).json({
      message: "Usuário cadastrado com sucesso.",
      usuario
    });
  } catch (error) {
    console.error("Erro em register:", error);
    return res.status(500).json({
      message: "Erro interno ao cadastrar usuário."
    });
  }
}

async function login(req, res) {
  try {
    const { email, senha } = req.body;

    if (!email || !senha) {
      return res.status(400).json({
        message: "E-mail e senha são obrigatórios."
      });
    }

    const usuario = await validarLogin(email, senha);

    if (!usuario) {
      return res.status(401).json({
        message: "Credenciais inválidas."
      });
    }

    return res.status(200).json({
      message: "Login realizado com sucesso.",
      usuario
    });
  } catch (error) {
    console.error("Erro em login:", error);
    return res.status(500).json({
      message: "Erro interno ao realizar login."
    });
  }
}

module.exports = {
  register,
  login
};