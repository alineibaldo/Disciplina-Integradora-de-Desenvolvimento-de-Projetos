/**
 * @swagger
 * /medidas/{codigo}:
 *   get:
 *     summary: Busca medidas pelo código
 *     tags: [Medidas]
 *     parameters:
 *       - in: path
 *         name: codigo
 *         required: true
 *         schema:
 *           type: string
 *     responses:
 *       200:
 *         description: Medidas encontradas
 *         content:
 *           application/json:
 *             example:
 *               busto: 90
 *               torax: 85
 *               cintura: 70
 *               quadril: 98
 *               coxa: 55
 *               numero_calcado: 37
 *               codigo: "MM-123456"
 *       404:
 *         description: Código não encontrado
 */