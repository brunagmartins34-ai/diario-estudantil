const multer = require("multer");

const storage = multer.diskStorage({
  destination: "src/uploads",
  filename: (req, file, cb) => {
    cb(null, Date.now() + "-" + file.originalname);
  }
});

const upload = multer({ storage });
const express = require("express");
const router = express.Router();
const Post = require("../models/Post");

// CRIAR POST (professor envia)
router.post("/", upload.single("imagem"), async (req, res) => {
  const { titulo, descricao, categoria } = req.body;

  const novoPost = new Post({
    titulo,
    descricao,
    categoria,
    imagem: req.file ? req.file.filename : null
  });

  await novoPost.save();
  res.json(novoPost);
});

// LISTAR APENAS APROVADOS (o que aparece)
router.get("/", async (req, res) => {
  const posts = await Post.find({ status: "aprovado" });
  res.json(posts);
});

// LISTAR TODOS (coordenação vê tudo)
router.get("/admin", async (req, res) => {
  const posts = await Post.find();
  res.json(posts);
});

// APROVAR POST
router.put("/aprovar/:id", async (req, res) => {
  await Post.findByIdAndUpdate(req.params.id, {
    status: "aprovado"
  });
  res.send("Post aprovado");
});

module.exports = router;