/**
 * @swagger
 * /auth/login:
 *   post:
 *     summary: Realiza login do usuário
 *     tags: [Autenticação]
 *     requestBody:
 *       required: true
 *       content:
 *         application/json:
 *           schema:
 *             type: object
 *             properties:
 *               email:
 *                 type: string
 *               senha:
 *                 type: string
 *     responses:
 *       200:
 *         description: Login realizado com sucesso
 *         content:
 *           application/json:
 *             example:
 *               message: "Login realizado com sucesso."
 *               usuario:
 *                 id: 1
 *                 nome: "Aline"
 *                 email: "aline@email.com"
 *       401:
 *         description: Credenciais inválidas
 */