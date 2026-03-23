
async function getAllUsers(){

    let headersList = {
        "Accept": "*/*"
    }

    let response = await fetch("http://localhost:3000/users", {
      method: "GET",
      headers: headersList
    });

    let users = await response.json();
    console.log(users);

    var container = document.getElementById("container");
    container.innerHTML = "";

    users.forEach(user => {
        tableLoad(user);
    });
}

async function getFindByIdUser(){

  var id = document.getElementById("idFilter").value;

  let response = await fetch("http://localhost:3000/users/" + id, { 
    method: "GET"
  });

  let user = await response.json();
  console.log(user);

  var container = document.getElementById("container");
  container.innerHTML = "";

  tableLoad(user);
}

function tableLoad(user){

  var container = document.getElementById("container");
  var register = document.createElement("tr");

  var cellId = document.createElement("td");
  var cellFirstName = document.createElement("td");
  var cellLastName = document.createElement("td");
  var cellAge = document.createElement("td");
  var cellEmail = document.createElement("td");
  var cellActions = document.createElement("td");

  cellId.innerText = user.id;
  cellFirstName.innerText = user.firstName;
  cellLastName.innerText = user.lastName;
  cellAge.innerText = user.age;
  cellEmail.innerText = user.email;

  let btnDelete = document.createElement("button");
  btnDelete.innerText = "Eliminar";
  btnDelete.className = "btn btn-danger btn-sm me-2";
  btnDelete.onclick = () => deleteUserById(user.id);

  let btnUpdate = document.createElement("button");
  btnUpdate.innerText = "Editar";
  btnUpdate.className = "btn btn-warning btn-sm";
  btnUpdate.onclick = () => loadUserToForm(user);

  cellActions.appendChild(btnDelete);
  cellActions.appendChild(btnUpdate);

  register.appendChild(cellId);
  register.appendChild(cellFirstName);
  register.appendChild(cellLastName);
  register.appendChild(cellAge);
  register.appendChild(cellEmail);
  register.appendChild(cellActions);

  container.appendChild(register);
}

async function deleteUserById(id){

  let confirmDelete = confirm("¿Eliminar usuario?");
  if(!confirmDelete) return;

  await fetch("http://localhost:3000/users/" + id, {
    method: "DELETE"
  });

  getAllUsers();
}

function loadUserToForm(user){
  document.getElementById("idFilter").value = user.id;
  document.getElementById("firstName").value = user.firstName;
  document.getElementById("lastName").value = user.lastName;
  document.getElementById("age").value = user.age;
  document.getElementById("email").value = user.email;
}


async function addUser(){
  try {
    let firstName = document.getElementById("firstName").value.trim();
    let lastName = document.getElementById("lastName").value.trim();
    let age = document.getElementById("age").value.trim();
    let email = document.getElementById("email").value.trim();

    if (firstName === "" || lastName === "" || age === "" || email === "") {
      alert("Todos los campos son obligatorios");
      return;
    }

    if (isNaN(age)) {
      alert("La edad debe ser un número");
      return;
    }

    let user = {
      firstName: firstName,
      lastName: lastName,
      age: Number(age),
      email: email
    };

    let response = await fetch("http://localhost:3000/users", {
      method: "POST",
      headers: {
        "Accept": "*/*",
        "Content-Type": "application/json"
      },
      body: JSON.stringify(user)
    });

    if (!response.ok) {
      throw new Error("Error al agregar usuario");
    }

    let data = await response.json();
    console.log("Usuario agregado:", data);

    document.getElementById("firstName").value = "";
    document.getElementById("lastName").value = "";
    document.getElementById("age").value = "";
    document.getElementById("email").value = "";

    getAllUsers();

    alert("Usuario agregado correctamente ");

  } catch (error) {
    console.error(error);
    alert("Ocurrió un error al agregar el usuario ");
  }
}


async function updateUser() {

  try {
    let id = document.getElementById("idFilter").value.trim();
    let firstName = document.getElementById("firstName").value.trim();
    let lastName = document.getElementById("lastName").value.trim();
    let age = document.getElementById("age").value.trim();
    let email = document.getElementById("email").value.trim();

    // Validar ID
    if (id === "") {
      alert("El ID es obligatorio");
      return;
    }

    // Crear objeto dinámico (solo lo que el usuario escribió)
    let user = {};

    if (firstName !== "") {
      user.firstName = firstName;
    }

    if (lastName !== "") {
      user.lastName = lastName;
    }

    if (age !== "") {
      if (isNaN(age)) {
        alert("La edad debe ser numérica");
        return;
      }
      user.age = Number(age);
    }

    if (email !== "") {
      user.email = email;
    }

    // Validar que al menos un campo se esté actualizando
    if (Object.keys(user).length === 0) {
      alert("Debes ingresar al menos un campo para actualizar");
      return;
    }

    // Petición PATCH
    let response = await fetch("http://localhost:3000/users/" + id, {
      method: "PATCH",
      headers: {
        "Content-Type": "application/json"
      },
      body: JSON.stringify(user)
    });

    if (!response.ok) {
      throw new Error("No se pudo actualizar");
    }

    let data = await response.json();
    console.log("Usuario actualizado:", data);

    document.getElementById("idFilter").value = "";
    document.getElementById("firstName").value = "";
    document.getElementById("lastName").value = "";
    document.getElementById("age").value = "";
    document.getElementById("email").value = "";

    getAllUsers();

    alert("Actualización parcial exitosa ");

  } catch (error) {
    console.error(error);
    alert("Error al actualizar ");
  }
}

async function deleteUser() {

  try {
    let id = document.getElementById("idFilter").value.trim();

    // 2. Validación 
    if (id === "") {
      alert("Debes ingresar un ID");
      return;
    }

    let confirmDelete = confirm("¿Seguro que quieres eliminar este usuario?");
    if (!confirmDelete) {
      return;
    }

    let response = await fetch("http://localhost:3000/users/" + id, {
      method: "DELETE"
    });

    // 5. Verificar respuesta
    if (!response.ok) {
      throw new Error("No se pudo eliminar el usuario");
    }

    console.log("Usuario eliminado");

    // 6. Limpiar inputs
    document.getElementById("idFilter").value = "";
    document.getElementById("firstName").value = "";
    document.getElementById("lastName").value = "";
    document.getElementById("age").value = "";
    document.getElementById("email").value = "";

    // 7. Recargar lista
    getAllUsers();
    alert("Usuario eliminado correctamente ");

  } catch (error) {
    console.error(error);
    alert("Error al eliminar el usuario");
  }
}

