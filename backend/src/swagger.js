const swaggerJsdoc = require("swagger-jsdoc");

const options = {
  definition: {
    openapi: "3.0.0",
    info: {
      title: "API - Sistema de Medidas Pessoais",
      version: "1.0.0",
      description:
        "API para cadastro de usuários, gerenciamento de medidas e consulta por código."
    },
    servers: [
      {
        url: "http://localhost:3001",
        description: "Servidor local"
      },
      {
        url: "https://disciplina-integradora-medidas-backend.onrender.com",
        description: "Produção"
      }
    ],
    components: {
      schemas: {
        Usuario: {
          type: "object",
          properties: {
            id: { type: "integer", example: 1 },
            nome: { type: "string", example: "Aline" },
            sobrenome: { type: "string", example: "Gonçalves" },
            email: { type: "string", example: "aline@email.com" }
          }
        },
        Medidas: {
          type: "object",
          properties: {
            id: { type: "integer", example: 1 },
            busto: { type: "number", example: 90 },
            torax: { type: "number", example: 85 },
            cintura: { type: "number", example: 70 },
            quadril: { type: "number", example: 98 },
            coxa: { type: "number", example: 55 },
            numero_calcado: { type: "integer", example: 37 },
            codigo: { type: "string", example: "MM-123456" }
          }
        }
      }
    }
  },
  apis: ["./src/routes/*.js"]
};

module.exports = swaggerJsdoc(options);