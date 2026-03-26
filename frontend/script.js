const API = "http://localhost:3000";

// =========================
// CRIAR POST
// =========================
async function criarPost() {
  const titulo = document.getElementById("titulo").value;
  const descricao = document.getElementById("descricao").value;
  const categoria = document.getElementById("categoria").value;
  const imagem = document.getElementById("imagem").files[0];

  if (!titulo || !descricao) {
    alert("Preencha todos os campos!");
    return;
  }

  const formData = new FormData();
  formData.append("titulo", titulo);
  formData.append("descricao", descricao);
  formData.append("categoria", categoria);
  formData.append("imagem", imagem);

  try {
    await fetch(`${API}/posts`, {
      method: "POST",
      body: formData
    });

    alert("Post enviado para aprovação! 🚀");

    limparCampos();
    carregarPosts();
    carregarAdmin();

  } catch (error) {
    console.error("Erro ao criar post:", error);
  }
}

// =========================
// LIMPAR CAMPOS
// =========================
function limparCampos() {
  document.getElementById("titulo").value = "";
  document.getElementById("descricao").value = "";
  document.getElementById("imagem").value = "";
}

// =========================
// LISTAR POSTS APROVADOS
// =========================
async function carregarPosts() {
  const res = await fetch(`${API}/posts`);
  const posts = await res.json();

  const div = document.getElementById("posts");
  div.innerHTML = "";

  posts
    .filter(p => p.aprovado === true)
    .forEach(post => {
      div.innerHTML += `
        <div class="card">
          ${post.imagem ? `<img src="${API}/uploads/${post.imagem}">` : ""}
          <h3>${post.titulo}</h3>
          <p>${post.descricao}</p>
          <small>📂 ${post.categoria}</small>
        </div>
      `;
    });
}

// =========================
// LISTAR ADMIN (NÃO APROVADOS)
// =========================
async function carregarAdmin() {
  const res = await fetch(`${API}/posts`);
  const posts = await res.json();

  const div = document.getElementById("admin");
  div.innerHTML = "";

  posts
    .filter(p => !p.aprovado)
    .forEach(post => {
      div.innerHTML += `
        <div class="card">
          <h3>${post.titulo}</h3>
          <p>${post.descricao}</p>
          <button onclick="aprovar('${post._id}')">Aprovar</button>
        </div>
      `;
    });
}

// =========================
// APROVAR POST
// =========================
async function aprovar(id) {
  try {
    await fetch(`${API}/posts/${id}`, {
      method: "PUT"
    });

    alert("Post aprovado! ✅");

    carregarPosts();
    carregarAdmin();

  } catch (error) {
    console.error("Erro ao aprovar:", error);
  }
}

// =========================
// INICIAR SISTEMA
// =========================
window.onload = () => {
  carregarPosts();
  carregarAdmin();
};