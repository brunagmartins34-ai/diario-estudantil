const mongoose = require("mongoose");

const PostSchema = new mongoose.Schema({
  titulo: String,
  descricao: String,
  imagem: String,
  categoria: String, // eventos, noticias, esportes...
  data: {
    type: Date,
    default: Date.now
  },
  status: {
    type: String,
    default: "pendente" // aprovado ou pendente
  }
});

module.exports = mongoose.model("Post", PostSchema);