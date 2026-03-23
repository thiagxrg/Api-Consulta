const API_CART = "http://localhost:3000/carts";
const API_PRODUCTS = "http://localhost:3000/products";


//  OBTENER TODOS LOS ITEMS DEL CARRITO
async function getCart() {
  try {
    const res = await fetch(API_CART);
    const cart = await res.json();

    const resProducts = await fetch(API_PRODUCTS);
    const products = await resProducts.json();

    const table = document.getElementById("cartTable");
    table.innerHTML = "";

    let totalGeneral = 0;

    cart.forEach(item => {
      const product = products.find(
  p => String(p.id) === String(item.productId)
);

      totalGeneral += item.total;

      const row = `
        <tr>
          <td>${item.id}</td>
          <td>${product ? product.title : "No existe"}</td>
          <td>${item.quantity}</td>
          <td>${item.price}</td>
          <td>${item.total}</td>
          <td>
            <button class="btn btn-danger btn-sm" onclick="deleteCart('${item.id}')">Eliminar</button>
            <button class="btn btn-warning btn-sm" onclick="loadCart('${item.id}')">Editar</button>
          </td>
        </tr>
      `;

      table.innerHTML += row;
    }); 

    document.getElementById("totalGeneral").textContent = totalGeneral;

  } catch (error) {
    console.error("Error al obtener carrito:", error);
  }
}


//  AGREGAR AL CARRITO
async function addToCart() {
  try {
    const productId = document.getElementById("productId").value;
    const quantity = document.getElementById("quantity").value;

    if (!productId || !quantity) {
      alert("Completa todos los campos");
      return;
    }

    // traer producto
    const res = await fetch(`${API_PRODUCTS}/${productId}`);
    const product = await res.json();

    if (!product.id) {
      alert("Producto no existe");
      return;
    }

    const price = product.price;
    const total = price * Number(quantity);

    const cartItem = {
      productId: Number(product.id),
      quantity: Number(quantity),
      price,
      total
    };

    await fetch(API_CART, {
      method: "POST",
      headers: {
        "Content-Type": "application/json"
      },
      body: JSON.stringify(cartItem)
    });

    alert("Producto agregado al carrito");
    getCart();

  } catch (error) {
    console.error("Error al agregar:", error);
  }
}


//  CARGAR ITEM EN FORMULARIO (EDITAR)
async function loadCart(id) {
  console.log("CLICK EDITAR ID:", id);

  try {
    const res = await fetch(`${API_CART}/${id}`);
    console.log("RESPUESTA:", res);

    const item = await res.json();
    console.log("ITEM:", item);

    document.getElementById("cartId").value = item.id;
    document.getElementById("productId").value = item.productId;
    document.getElementById("quantity").value = item.quantity;

    calcularTotal();

  } catch (error) {
    console.error("ERROR EN LOAD:", error);
  }
}


//  ACTUALIZAR ITEM
async function updateCart() {
  try {
    const id = document.getElementById("cartId").value;
    const productId = document.getElementById("productId").value;
    const quantity = document.getElementById("quantity").value;

    if (!id) {
      alert("Selecciona un registro");
      return;
    }

    const res = await fetch(`${API_PRODUCTS}/${productId}`);
    const product = await res.json();

    const price = product.price;
    const total = price * Number(quantity);

    const updatedItem = {
      productId: product.id,
      quantity: Number(quantity),
      price,
      total
    };

    await fetch(`${API_CART}/${id}`, {
      method: "PUT",
      headers: {
        "Content-Type": "application/json"
      },
      body: JSON.stringify(updatedItem)
    });

    alert("Carrito actualizado");
    getCart();

  } catch (error) {
    console.error("Error al actualizar:", error);
  }
}


//  ELIMINAR ITEM
async function deleteCart(id) {
  try {
    await fetch(`${API_CART}/${id}`, {
      method: "DELETE"
    });

    alert("Eliminado correctamente");
    getCart();

  } catch (error) {
    console.error("Error al eliminar:", error);
  }
}