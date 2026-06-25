var carrito = [];

function renderizarProductos() {
  var contenedor = document.getElementById("catalogo");

  productos.forEach(function(producto) {
    var precio = "$" + producto.precio.toLocaleString("es-AR");

    var tarjeta = '<div class="col-12 col-sm-6 col-lg-4">' +
      '<div class="card h-100">' +
      '<img src="' + producto.imagen + '" class="card-img-top" alt="' + producto.nombre + '" style="height:250px;object-fit:cover;">' +
      '<div class="card-body d-flex flex-column">' +
      '<small style="color:var(--acento);text-transform:uppercase;">' + producto.categoria + '</small>' +
      '<h5 class="card-title mt-1">' + producto.nombre + '</h5>' +
      '<p class="card-text">' + producto.descripcion + '</p>' +
      '<div class="mt-auto d-flex justify-content-between align-items-center">' +
      '<span style="font-weight:700;">' + precio + '</span>' +
      '<button class="btn-agregar btn-principal" ' +
      'data-nombre="' + producto.nombre + '" ' +
      'data-precio="' + producto.precio + '" ' +
      'style="font-size:0.8rem;padding:0.5rem 1rem;border:none;cursor:pointer;">Agregar</button>' +
      '</div></div></div></div>';

    contenedor.innerHTML += tarjeta;
  });

  document.getElementById("catalogo").addEventListener("click", function(e) {
    if (e.target.classList.contains("btn-agregar")) {
      var nombre = e.target.getAttribute("data-nombre");
      var precio = parseInt(e.target.getAttribute("data-precio"));
      carrito.push({ nombre: nombre, precio: precio });
      mostrarCarrito();
    }
  });
}

function mostrarCarrito() {
  var modal = document.getElementById("modalCarrito");
  if (!modal) return;
  var lista = document.getElementById("listaCarrito");
  var total = document.getElementById("totalCarrito");
  lista.innerHTML = "";
  var sum = 0;
  carrito.forEach(function(item) {
    lista.innerHTML += "<li>" + item.nombre + " — $" + item.precio.toLocaleString("es-AR") + "</li>";
    sum += item.precio;
  });
  total.textContent = "$" + sum.toLocaleString("es-AR");
  modal.style.display = "flex";
}

document.addEventListener("DOMContentLoaded", renderizarProductos);