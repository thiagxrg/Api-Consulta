//función para consulta todos los productos 
async function getAllProducts(){
  //cabecera de la petición
  let headersList = {
  "Accept": "*/*",
  "User-Agent": "Thunder Client (https://www.thunderclient.com)"
  }
  //petición al servidor
  //fetch("end point del servidor"
  let response = await fetch("http://localhost:3000/products", { 
    //tipo de petición
    method: "GET",
    //agregar cabecera
    headers: headersList
  });

  //conversión de la respuesta en texto
  // let data = await response.text();
  // console.log(data);

  //conversión de la respuesta en json
  let products=await response.json();
  console.log(products);

  //impresión del resultado en etiqueta p
  // document.getElementById("Result").innerText=data;
  var container=document.getElementById("container");
    container.innerHTML="";
  //ciclo para mostrar los productos
  products.forEach(product => {

    // //creación de la estructura de la tabla    
    // var register=document.createElement("tr");
    // var cellId=document.createElement("td");
    // var cellTitle=document.createElement("td");
    // var cellPrice=document.createElement("td");

    // //mostrar los datos en las celdas
    // cellId.innerText=product.id;
    // cellTitle.innerText=product.title;
    // cellPrice.innerText=product.price;

    // //estructura para agregar los elementos
    // register.appendChild(cellId);
    // register.appendChild(cellTitle);
    // register.appendChild(cellPrice);
    // container.appendChild(register);
    //separación de la carga de la tabla
  tableLoad(product);
  });
     
    
}

//función para consulta todos los productos 
async function getFindByIdProduct(){
  var id=document.getElementById("idFilter").value
  //cabecera de la petición
  let headersList = {
  "Accept": "*/*",
  "User-Agent": "Thunder Client (https://www.thunderclient.com)"
  }
  //petición al servidor
  //fetch("end point del servidor"
  let response = await fetch("http://localhost:3000/products/"+id, { 
    //tipo de petición
    method: "GET",
    //agregar cabecera
    headers: headersList
  });

  //conversión de la respuesta en texto
  // let data = await response.text();
  // console.log(data);

  //conversión de la respuesta en json
  let product=await response.json();
  console.log(product);

  //impresión del resultado en etiqueta p
  // document.getElementById("Result").innerText=data;
      container.innerHTML="";
  tableLoad(product);
}

function tableLoad(product){
  var container=document.getElementById("container");

  var register=document.createElement("tr");
  var cellId=document.createElement("td");
  var cellTitle=document.createElement("td");
  var cellPrice=document.createElement("td");
  var cellActions=document.createElement("td");

  cellId.innerText=product.id;
  cellTitle.innerText=product.title;
  cellPrice.innerText=product.price;

  // 🔴 BOTÓN ELIMINAR
  let btnDelete=document.createElement("button");
  btnDelete.innerText="Eliminar";
  btnDelete.className="btn btn-danger btn-sm me-2";
  btnDelete.onclick=()=>deleteProductById(product.id);

  // 🟡 BOTÓN EDITAR
  let btnUpdate=document.createElement("button");
  btnUpdate.innerText="Editar";
  btnUpdate.className="btn btn-warning btn-sm me-2";
  btnUpdate.onclick=()=>loadProductToForm(product);

  // 🟢 BOTÓN CARRITO (ESTE ES EL IMPORTANTE)
  let btnCart=document.createElement("button");
  btnCart.innerText="🛒 Agregar";
  btnCart.className="btn btn-success btn-sm";
  btnCart.onclick=()=>addProductToCart(product.id);

  // agregar botones
  cellActions.appendChild(btnDelete);
  cellActions.appendChild(btnUpdate);
  cellActions.appendChild(btnCart);

  register.appendChild(cellId);
  register.appendChild(cellTitle);
  register.appendChild(cellPrice);
  register.appendChild(cellActions);

  container.appendChild(register);
}


async function deleteProductById(id){
  let confirmDelete=confirm("¿Eliminar producto?");
  if(!confirmDelete) return;

  await fetch("http://localhost:3000/products/"+id, { 
    method: "DELETE"
  });

  getAllProducts();
}

function loadProductToForm(product){
  document.getElementById("idFilter").value=product.id;
  document.getElementById("title").value=product.title;
  document.getElementById("price").value=product.price;
}
/***


***/




async function addProduct() {

  try {
    // 1. Capturar valores
    let title = document.getElementById("title").value.trim();
    let price = document.getElementById("price").value.trim();

    // 2. Validaciones
    if (title === "" || price === "") {
      alert("Todos los campos son obligatorios");
      return;
    }

    if (isNaN(price)) {
      alert("El precio debe ser un número");
      return;
    }

    // 3. Crear objeto producto
    let product = {
      title: title,
      price: Number(price)
    };

    // 4. Petición al servidor
    let response = await fetch("http://localhost:3000/products", {
      method: "POST",
      headers: {
        "Content-Type": "application/json"
      },
      body: JSON.stringify(product)
    });

    // 5. Verificar respuesta
    if (!response.ok) {
      throw new Error("Error al agregar producto");
    }

    let data = await response.json();
    console.log("Producto agregado:", data);

    // 6. Limpiar inputs
    document.getElementById("title").value = "";
    document.getElementById("price").value = "";

    // 7. Recargar lista
    getAllProducts();

    alert("Producto agregado correctamente ");

  } catch (error) {
    console.error(error);
    alert("Ocurrió un error al agregar el producto ");
  }
}

async function updateProduct() {

  try {
    let id = document.getElementById("idFilter").value.trim();
    let title = document.getElementById("title").value.trim();
    let price = document.getElementById("price").value.trim();

    // Validar ID
    if (id === "") {
      alert("El ID es obligatorio");
      return;
    }

    // Crear objeto dinámico (solo lo que el usuario escribió)
    let product = {};

    if (title !== "") {
      product.title = title;
    }

    if (price !== "") {
      if (isNaN(price)) {
        alert("El precio debe ser numérico");
        return;
      }
      product.price = Number(price);
    }

    // Validar que al menos un campo se esté actualizando
    if (Object.keys(product).length === 0) {
      alert("Debes ingresar al menos un campo para actualizar");
      return;
    }

    // Petición PATCH
    let response = await fetch("http://localhost:3000/products/" + id, {
      method: "PATCH",
      headers: {
        "Content-Type": "application/json"
      },
      body: JSON.stringify(product)
    });

    if (!response.ok) {
      throw new Error("No se pudo actualizar");
    }

    let data = await response.json();
    console.log("Producto actualizado:", data);

    document.getElementById("idFilter").value = "";
    document.getElementById("title").value = "";
    document.getElementById("price").value = "";

    getAllProducts();

    alert("Actualización parcial exitosa ");

  } catch (error) {
    console.error(error);
    alert("Error al actualizar ");
  }
}

async function deleteProduct() {

  try {
    let id = document.getElementById("idFilter").value.trim();

    // 2. Validación 
    if (id === "") {
      alert("Debes ingresar un ID");
      return;
    }

    let confirmDelete = confirm("¿Seguro que quieres eliminar este producto?");
    if (!confirmDelete) {
      return;
    }

    let response = await fetch("http://localhost:3000/products/" + id, {
      method: "DELETE"
    });

    // 5. Verificar respuesta
    if (!response.ok) {
      throw new Error("No se pudo eliminar el producto");
    }

    console.log("Producto eliminado");

    // 6. Limpiar inputs
    document.getElementById("idFilter").value = "";
    document.getElementById("title").value = "";
    document.getElementById("price").value = "";

    // 7. Recargar lista
    getAllProducts();

    alert("Producto eliminado correctamente ");

  } catch (error) {
    console.error(error);
    alert("Error al eliminar el producto");
  }
}
const row = `
<tr>
  <td>${product.id}</td>
  <td>${product.title}</td>
  <td>${product.price}</td>
  <td>
    <button class="btn btn-success" onclick="addProductToCart(${product.id})">
      🛒 Agregar
    </button>
  </td>
</tr>
`;

async function addProductToCart(productId) {
  try {
    // 1. traer producto
    const res = await fetch(`http://localhost:3000/products/${productId}`);
    const product = await res.json();

    // 2. revisar si ya existe en carrito
    const resCart = await fetch(`http://localhost:3000/carts`);
    const cart = await resCart.json();

    const existing = cart.find(item => item.productId == productId);

    if (existing) {
      // actualizar cantidad
      const newQuantity = existing.quantity + 1;
      const total = newQuantity * product.price;

      await fetch(`http://localhost:3000/carts/${existing.id}`, {
        method: "PUT",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          productId,
          quantity: newQuantity,
          price: product.price,
          total
        })
      });

    } else {
      // crear nuevo
      await fetch(`http://localhost:3000/carts`, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          productId,
          quantity: 1,
          price: product.price,
          total: product.price
        })
      });
    }

    alert("Producto agregado al carrito 🛒");

  } catch (error) {
    console.error("Error:", error);
  }
  alert("Producto agregado al carrito 🛒");

// 🔥 RECARGAR CARRITO (IMPORTANTE)
if (typeof getCart === "function") {
  getCart();
}
}