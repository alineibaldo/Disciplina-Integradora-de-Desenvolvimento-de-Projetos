const express = require("express");
const router = express.Router();

const { getById, remove } = require("../controllers/usuariosController");

/**
 * @swagger
 * tags:
 *   name: Usuários
 *   description: Rotas de usuários
 */

/**
 * @swagger
 * /usuarios/{id}:
 *   get:
 *     summary: Busca usuário por ID
 *     tags: [Usuários]
 *     parameters:
 *       - in: path
 *         name: id
 *         required: true
 *         schema:
 *           type: integer
 *         example: 1
 *     responses:
 *       200:
 *         description: Usuário encontrado
 *       404:
 *         description: Usuário não encontrado
 */
router.get("/:id", getById);

/**
 * @swagger
 * /usuarios/{id}:
 *   delete:
 *     summary: Exclui usuário por ID
 *     tags: [Usuários]
 *     parameters:
 *       - in: path
 *         name: id
 *         required: true
 *         schema:
 *           type: integer
 *         example: 1
 *     responses:
 *       200:
 *         description: Usuário excluído com sucesso
 *       404:
 *         description: Usuário não encontrado
 */
router.delete("/:id", remove);

module.exports = router;