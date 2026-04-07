const express = require("express");
const cors = require("cors");

const authRoutes = require("./routes/auth");
const medidasRoutes = require("./routes/medidas");

const app = express();

app.use(cors());
app.use(express.json());

app.use("/auth", authRoutes);
app.use("/medidas", medidasRoutes);

app.get("/", (req, res) => {
  res.json({ message: "API Minhas Medidas funcionando." });
});

const PORT = 3001;

app.listen(PORT, () => {
  console.log(`Servidor rodando em http://localhost:${PORT}`);
});