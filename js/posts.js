const API = "http://localhost:3000/posts";

// 🔍 OBTENER TODOS
async function getPosts() {
  const res = await fetch(API);
  const posts = await res.json();

  const table = document.getElementById("postTable");
  table.innerHTML = "";

  posts.forEach(post => {
    table.innerHTML += `
      <tr>
        <td>${post.id}</td>
        <td>${post.title}</td>
        <td>${post.body}</td>
        <td>${post.views}</td>
        <td>
          <button class="btn btn-warning btn-sm" onclick="loadPost('${post.id}')">Editar</button>
          <button class="btn btn-danger btn-sm" onclick="deletePostById(${post.id})">Eliminar</button>
        </td>
      </tr>
    `;
  });
}

// ➕ AGREGAR
async function addPost() {
  const title = document.getElementById("title").value;
  const body = document.getElementById("body").value;
  const views = document.getElementById("views").value;

  if (!title || !body || !views) {
    alert("Completa todos los campos");
    return;
  }

  const post = {
    title,
    body,
    views: Number(views)
  };

  await fetch(API, {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify(post)
  });

  getPosts();
}

// ✏️ CARGAR EN FORM
async function loadPost(id) {
  console.log("ID recibido:", id);

  const res = await fetch(`${API}/${id}`);
  console.log("Response:", res);

  const post = await res.json();
  console.log("Post:", post);

  document.getElementById("postId").value = post.id || "";
  document.getElementById("title").value = post.title || "";
  document.getElementById("body").value = post.body || "";
  document.getElementById("views").value = post.views || "";
}

// 🔄 ACTUALIZAR
async function updatePost() {
  const id = document.getElementById("postId").value;
  const title = document.getElementById("title").value;
  const body = document.getElementById("body").value;
  const views = document.getElementById("views").value;

  if (!id) {
    alert("Ingresa ID");
    return;
  }

  const post = {
    title,
    body,
    views: Number(views)
  };

  await fetch(`${API}/${id}`, {
    method: "PUT",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify(post)
  });

  getPosts();
}

// ❌ ELIMINAR
async function deletePost() {
  const id = document.getElementById("postId").value;

  if (!id) {
    alert("Ingresa ID");
    return;
  }

  await fetch(`${API}/${id}`, {
    method: "DELETE"
  });

  getPosts();
}

// ❌ ELIMINAR POR BOTÓN
async function deletePostById(id) {
  await fetch(`${API}/${id}`, {
    method: "DELETE"
  });

  getPosts();
}