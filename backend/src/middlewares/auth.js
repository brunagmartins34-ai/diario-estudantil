const User = require("../models/User");
const jwt = require("jsonwebtoken");
const bcrypt = require("bcrypt");

exports.register = async (req, res) => {
  const hash = await bcrypt.hash(req.body.senha, 10);
  const user = new User({ ...req.body, senha: hash });
  await user.save();
  res.json(user);
};

exports.login = async (req, res) => {
  const user = await User.findOne({ email: req.body.email });
  const ok = await bcrypt.compare(req.body.senha, user.senha);

  if (!ok) return res.status(400).json("Erro login");

  const token = jwt.sign({ id: user._id, tipo: user.tipo }, "segredo");
  res.json({ token });
};