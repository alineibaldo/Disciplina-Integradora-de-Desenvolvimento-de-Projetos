const express = require("express");
const router = express.Router();

const {
  create,
  getByCodigo,
  getByUsuario,
  remove
} = require("../controllers/medidasController");

/**
 * @swagger
 * tags:
 *   name: Medidas
 *   description: Rotas de medidas do usuário
 */

/**
 * @swagger
 * /medidas:
 *   post:
 *     summary: Cria ou atualiza medidas do usuário
 *     tags: [Medidas]
 *     requestBody:
 *       required: true
 *       content:
 *         application/json:
 *           schema:
 *             type: object
 *             required:
 *               - idUsuario
 *               - busto
 *               - torax
 *               - cintura
 *               - quadril
 *               - coxa
 *               - numero_calcado
 *             properties:
 *               idUsuario:
 *                 type: integer
 *                 example: 1
 *               busto:
 *                 type: number
 *                 example: 90
 *               torax:
 *                 type: number
 *                 example: 85
 *               cintura:
 *                 type: number
 *                 example: 70
 *               quadril:
 *                 type: number
 *                 example: 98
 *               coxa:
 *                 type: number
 *                 example: 55
 *               numero_calcado:
 *                 type: integer
 *                 example: 37
 *     responses:
 *       200:
 *         description: Medidas salvas com sucesso
 *       400:
 *         description: Campos obrigatórios ausentes
 *       404:
 *         description: Usuário não encontrado
 */
router.post("/", create);

/**
 * @swagger
 * /medidas/usuario/{idUsuario}:
 *   get:
 *     summary: Busca medidas por ID do usuário
 *     tags: [Medidas]
 *     parameters:
 *       - in: path
 *         name: idUsuario
 *         required: true
 *         schema:
 *           type: integer
 *         example: 1
 *     responses:
 *       200:
 *         description: Medidas encontradas
 *       404:
 *         description: Medidas não encontradas
 */
router.get("/usuario/:idUsuario", getByUsuario);

/**
 * @swagger
 * /medidas/{codigo}:
 *   get:
 *     summary: Busca medidas pelo código de acesso
 *     tags: [Medidas]
 *     parameters:
 *       - in: path
 *         name: codigo
 *         required: true
 *         schema:
 *           type: string
 *         example: MM-123456
 *     responses:
 *       200:
 *         description: Medidas encontradas
 *       404:
 *         description: Código não encontrado
 */
router.get("/:codigo", getByCodigo);

/**
 * @swagger
 * /medidas/usuario/{idUsuario}:
 *   delete:
 *     summary: Exclui medidas do usuário
 *     tags: [Medidas]
 *     parameters:
 *       - in: path
 *         name: idUsuario
 *         required: true
 *         schema:
 *           type: integer
 *         example: 1
 *     responses:
 *       200:
 *         description: Medidas excluídas com sucesso
 *       404:
 *         description: Nenhum cadastro encontrado
 */
router.delete("/usuario/:idUsuario", remove);

module.exports = router;