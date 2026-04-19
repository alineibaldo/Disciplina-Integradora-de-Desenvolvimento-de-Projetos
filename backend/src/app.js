const express = require("express");
const cors = require("cors");
const swaggerUi = require("swagger-ui-express");

const authRoutes = require("./routes/authRoutes");
const medidasRoutes = require("./routes/medidasRoutes");
const usuariosRoutes = require("./routes/usuariosRoutes");
const swaggerSpec = require("./swagger");

const app = express();

app.use(
  cors({
    origin: "*"
  })
);

app.use(express.json());

app.get("/", (req, res) => {
  res.json({ message: "API Sistema de Medidas Pessoais funcionando." });
});

app.get("/api-docs", (req, res) => {
  res.redirect("/api-docs/");
});

app.use("/api-docs", swaggerUi.serve, swaggerUi.setup(swaggerSpec));

app.use("/auth", authRoutes);
app.use("/medidas", medidasRoutes);
app.use("/usuarios", usuariosRoutes);

module.exports = app;