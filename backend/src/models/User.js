const mongoose = require("mongoose");

const User = new mongoose.Schema({
  nome: String,
  email: String,
  senha: String,
  tipo: String
});

module.exports = mongoose.model("User", User);