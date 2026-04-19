const express = require("express");
const router = express.Router();

const { getById, remove } = require("../controllers/usuariosController");

router.get("/:id", getById);
router.delete("/:id", remove);

module.exports = router;