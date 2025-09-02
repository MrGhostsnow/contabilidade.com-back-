const express = require("express");
const router = express.Router();
const db = require("../database/db");

// POST /produtos
router.post("/", (req, res) => {
  const { nome, preco, estoque } = req.body;

  // Validação mínima
  if (!nome || !preco) {
    return res.status(400).json({ error: "Nome e preço são obrigatórios." });
  }

  db.run(
    `INSERT INTO produtos (nome, preco, estoque) VALUES (?, ?, ?)`,
    [nome, preco, estoque],
    function (err) {
      if (err) {
        return res.status(500).json({ error: err.message });
      }
      res.status(201).json({ id: this.lastID, nome, preco, estoque });
    }
  );
});

// GET /produtos
router.get("/", (req, res) => {
  const { busca } = req.query;
  let sql = "SELECT * FROM produtos";
  let params = [];

  // Simples busca por nome
  if (busca) {
    sql += " WHERE nome LIKE ?";
    params.push(`%${busca}%`);
  }

  db.all(sql, params, (err, rows) => {
    if (err) {
      return res.status(500).json({ error: err.message });
    }
    res.json(rows);
  });
});

// GET /produtos/:id
router.get("/:id", (req, res) => {
  const { id } = req.params;
  db.get("SELECT * FROM produtos WHERE id = ?", [id], (err, row) => {
    if (err) {
      return res.status(500).json({ error: err.message });
    }
    if (!row) {
      return res.status(404).json({ error: "Produto não encontrado." });
    }
    res.json(row);
  });
});

module.exports = router;
