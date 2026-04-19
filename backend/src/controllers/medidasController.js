const {
  buscarMedidasPorCodigo,
  buscarMedidasPorUsuario,
  criarOuAtualizarMedidas,
  excluirMedidas
} = require("../services/medidasService");

const { buscarUsuarioPorId } = require("../services/usuarioService");

async function create(req, res) {
  try {
    const {
      idUsuario,
      busto,
      torax,
      cintura,
      quadril,
      coxa,
      numero_calcado
    } = req.body;

    if (
      !idUsuario ||
      busto === undefined ||
      torax === undefined ||
      cintura === undefined ||
      quadril === undefined ||
      coxa === undefined ||
      numero_calcado === undefined ||
      busto === "" ||
      torax === "" ||
      cintura === "" ||
      quadril === "" ||
      coxa === "" ||
      numero_calcado === ""
    ) {
      return res.status(400).json({
        message: "Todos os campos de medidas são obrigatórios."
      });
    }

    const usuario = await buscarUsuarioPorId(idUsuario);

    if (!usuario) {
      return res.status(404).json({
        message: "Usuário não encontrado."
      });
    }

    const resultado = await criarOuAtualizarMedidas({
      idUsuario,
      busto,
      torax,
      cintura,
      quadril,
      coxa,
      numero_calcado
    });

    return res.status(200).json({
      message: "Medidas salvas com sucesso.",
      medidas: resultado
    });
  } catch (error) {
    console.error("Erro ao salvar medidas:", error);
    return res.status(500).json({
      message: "Erro interno ao salvar medidas."
    });
  }
}

async function getByCodigo(req, res) {
  try {
    const { codigo } = req.params;

    const medidas = await buscarMedidasPorCodigo(codigo);

    if (!medidas) {
      return res.status(404).json({
        message: "Código não encontrado."
      });
    }

    return res.status(200).json(medidas);
  } catch (error) {
    console.error("Erro em getByCodigo:", error);
    return res.status(500).json({
      message: "Erro interno ao consultar medidas."
    });
  }
}

async function getByUsuario(req, res) {
  try {
    const { idUsuario } = req.params;

    const medidas = await buscarMedidasPorUsuario(idUsuario);

    if (!medidas) {
      return res.status(404).json({
        message: "Medidas não encontradas para este usuário."
      });
    }

    return res.status(200).json(medidas);
  } catch (error) {
    console.error("Erro em getByUsuario:", error);
    return res.status(500).json({
      message: "Erro interno ao buscar medidas do usuário."
    });
  }
}

async function remove(req, res) {
  try {
    const { idUsuario } = req.params;

    const resultado = await excluirMedidas(idUsuario);

    if (resultado.deletadas === 0) {
      return res.status(404).json({
        message: "Nenhum cadastro de medidas foi encontrado."
      });
    }

    return res.status(200).json({
      message: "Medidas excluídas com sucesso."
    });
  } catch (error) {
    console.error("Erro em remove medidas:", error);
    return res.status(500).json({
      message: "Erro interno ao excluir medidas."
    });
  }
}

module.exports = {
  create,
  getByCodigo,
  getByUsuario,
  remove
};