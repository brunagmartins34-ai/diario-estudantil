const Post = require("../models/Post");

exports.criar = async (req, res) => {
  const imagens = req.files?.map(f => f.filename);

  const post = new Post({
    ...req.body,
    imagens,
    status: "pendente"
  });

  await post.save();
  res.json(post);
};

exports.pendentes = async (req, res) => {
  res.json(await Post.find({ status: "pendente" }));
};

exports.aprovar = async (req, res) => {
  res.json(await Post.findByIdAndUpdate(req.params.id, { status: "aprovado" }, { new: true }));
};

exports.aprovados = async (req, res) => {
  res.json(await Post.find({ status: "aprovado" }));
};