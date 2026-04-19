const {
  buscarUsuarioPorId,
  excluirUsuario
} = require("../services/usuarioService");

async function getById(req, res) {
  try {
    const { id } = req.params;

    const usuario = await buscarUsuarioPorId(id);

    if (!usuario) {
      return res.status(404).json({
        message: "Usuário não encontrado."
      });
    }

    return res.status(200).json(usuario);
  } catch (error) {
    console.error("Erro em getById:", error);
    return res.status(500).json({
      message: "Erro interno ao buscar usuário."
    });
  }
}

async function remove(req, res) {
  try {
    const { id } = req.params;

    const resultado = await excluirUsuario(id);

    if (resultado.deletados === 0) {
      return res.status(404).json({
        message: "Usuário não encontrado."
      });
    }

    return res.status(200).json({
      message: "Usuário excluído com sucesso."
    });
  } catch (error) {
    console.error("Erro em remove usuário:", error);
    return res.status(500).json({
      message: "Erro interno ao excluir usuário."
    });
  }
}

module.exports = {
  getById,
  remove
};