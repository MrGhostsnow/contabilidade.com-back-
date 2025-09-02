const express = require("express");
const router = express.Router();
const db = require("../database/db");

// POST /clientes
router.post("/", (req, res) => {
  const { nome, email } = req.body;

  // Validações mínimas
  if (!nome || !email) {
    return res.status(400).json({ error: "Nome e email são obrigatórios." });
  }

  db.run(
    `INSERT INTO clientes (nome, email) VALUES (?, ?)`,
    [nome, email],
    function (err) {
      if (err) {
        // Verifica se o erro é de unicidade do email
        if (err.message.includes("UNIQUE constraint failed")) {
          return res
            .status(409)
            .json({ error: "Este email já está cadastrado." });
        }
        return res.status(500).json({ error: err.message });
      }
      res.status(201).json({ id: this.lastID, nome, email });
    }
  );
});

// GET /clientes
router.get("/", (req, res) => {
  db.all("SELECT * FROM clientes", [], (err, rows) => {
    if (err) {
      return res.status(500).json({ error: err.message });
    }
    res.json(rows);
  });
});

// GET /clientes/:id
router.get("/:id", (req, res) => {
  const { id } = req.params;
  db.get("SELECT * FROM clientes WHERE id = ?", [id], (err, row) => {
    if (err) {
      return res.status(500).json({ error: err.message });
    }
    if (!row) {
      return res.status(404).json({ error: "Cliente não encontrado." });
    }
    res.json(row);
  });
});

module.exports = router;
