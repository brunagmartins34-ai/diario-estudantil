const mongoose = require("mongoose");

const Post = new mongoose.Schema({
  descricao: String,
  imagens: [String],
  professor: String,
  categoria: String,
  turma: String,
  status: {
    type: String,
    default: "pendente"
  },
  data: Date
});

module.exports = mongoose.model("Post", Post);