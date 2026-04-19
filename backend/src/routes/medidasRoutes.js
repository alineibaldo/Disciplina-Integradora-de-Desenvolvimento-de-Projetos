const express = require("express");
const router = express.Router();

const {
  create,
  getByCodigo,
  getByUsuario,
  remove
} = require("../controllers/medidasController");

router.post("/", create);
router.get("/usuario/:idUsuario", getByUsuario);
router.get("/:codigo", getByCodigo);
router.delete("/usuario/:idUsuario", remove);

module.exports = router;