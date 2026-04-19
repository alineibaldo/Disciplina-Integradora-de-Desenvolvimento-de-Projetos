const swaggerJsdoc = require("swagger-jsdoc");
const path = require("path");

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
    ]
  },
  apis: [path.join(__dirname, "routes/*.js")]
};

const swaggerSpec = swaggerJsdoc(options);

module.exports = swaggerSpec;