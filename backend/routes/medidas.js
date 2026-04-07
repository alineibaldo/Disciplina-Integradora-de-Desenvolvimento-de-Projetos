const express = require("express");
const router = express.Router();

const { medidas, usuarios } = require("../data/store");

function gerarCodigo() {
  const numero = Math.floor(100000 + Math.random() * 900000);
  return `MM-${numero}`;
}

router.post("/", (req, res) => {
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

  const usuario = usuarios.find((u) => u.id === Number(idUsuario));

  if (!usuario) {
    return res.status(404).json({
      message: "Usuário não encontrado."
    });
  }

  const medidaExistente = medidas.find(
    (m) => m.idUsuario === Number(idUsuario)
  );

  if (medidaExistente) {
    return res.status(409).json({
      message: "O usuário já possui medidas cadastradas."
    });
  }

  let codigo = gerarCodigo();
  while (medidas.find((m) => m.codigo === codigo)) {
    codigo = gerarCodigo();
  }

  const novaMedida = {
    id: medidas.length + 1,
    idUsuario: Number(idUsuario),
    codigo,
    nome: `${usuario.nome} ${usuario.sobrenome}`,
    busto: Number(busto),
    torax: Number(torax),
    cintura: Number(cintura),
    quadril: Number(quadril),
    coxa: Number(coxa),
    numero_calcado: Number(numero_calcado)
  };

  medidas.push(novaMedida);

  return res.status(201).json({
    message: "Medidas cadastradas com sucesso.",
    medidas: novaMedida
  });
});

router.get("/usuario/:idUsuario", (req, res) => {
  const { idUsuario } = req.params;

  const registro = medidas.find((m) => m.idUsuario === Number(idUsuario));

  if (!registro) {
    return res.status(404).json({
      message: "Medidas não encontradas para este usuário."
    });
  }

  return res.status(200).json(registro);
});

router.get("/:codigo", (req, res) => {
  const { codigo } = req.params;

  const medida = medidas.find((item) => item.codigo === codigo);

  if (!medida) {
    return res.status(404).json({
      message: "Código não encontrado."
    });
  }

  return res.status(200).json(medida);
});

module.exports = router;