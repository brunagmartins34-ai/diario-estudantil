const express = require('express');
const router = express.Router();

router.get('/', (req, res) => {
  res.send('Rota de auth funcionando');
});

module.exports = router;
router.post("/login", (req, res) => {
  const { usuario, senha } = req.body;

  if (usuario === "admin" && senha === "123") {
    return res.json({ tipo: "admin" });
  }

  return res.json({ tipo: "professor" });
});