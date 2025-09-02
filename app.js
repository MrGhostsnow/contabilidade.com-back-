const express = require("express");
const app = express();
const PORT = process.env.PORT || 3000;

require("./database/db");

app.use(express.json());

const produtosRoutes = require("./routes/produtos");
const clientesRoutes = require("./routes/clientes");

app.use("/produtos", produtosRoutes);
app.use("/clientes", clientesRoutes);

app.listen(PORT, () => {
  console.log(`Servidor rodando na porta ${PORT}`);
});
