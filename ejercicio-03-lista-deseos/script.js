// Catálogo original de TechCart.
const productos = [
  { id: 1, nombre: "Laptop", precio: 2500, categoria: "Computadoras" },
  { id: 2, nombre: "Monitor", precio: 780, categoria: "Pantallas" },
  { id: 3, nombre: "Teclado", precio: 120, categoria: "Accesorios" },
  { id: 4, nombre: "Mouse", precio: 65, categoria: "Accesorios" },
  { id: 5, nombre: "Audífonos", precio: 180, categoria: "Audio" },
  { id: 6, nombre: "Webcam", precio: 160, categoria: "Video" }
];

const catalogo = document.querySelector("#catalogo");
const contador = document.querySelector("#contador");
const claveDeseos = "techcart_deseos";

// Escapa caracteres especiales antes de usar innerHTML.
const escaparHTML = (texto) =>
  String(texto)
    .replaceAll("&", "&amp;")
    .replaceAll("<", "&lt;")
    .replaceAll(">", "&gt;")
    .replaceAll('"', "&quot;")
    .replaceAll("'", "&#039;");

// Recupera los deseos guardados sin detener la página si ocurre un error.
const cargarDeseos = () => {
  try {
    const datosGuardados = JSON.parse(localStorage.getItem(claveDeseos));
    return Array.isArray(datosGuardados) ? datosGuardados : [];
  } catch (error) {
    console.log("No se pudieron recuperar los deseos.");
    return [];
  }
};

// Guarda los deseos actuales de forma segura.
const guardarDeseos = (deseos) => {
  try {
    localStorage.setItem(claveDeseos, JSON.stringify(deseos));
  } catch (error) {
    console.log("No se pudieron guardar los deseos.");
  }
};

let deseos = cargarDeseos();

// Genera todas las tarjetas a partir del catálogo.
const mostrarCatalogo = () => {
  catalogo.innerHTML = productos
    .map((producto) => {
      const seleccionado = deseos.includes(producto.id);

      return `
        <article class="tarjeta">
          <h2>${escaparHTML(producto.nombre)}</h2>
          <p class="precio">S/ ${escaparHTML(producto.precio.toFixed(2))}</p>
          <p class="categoria">Categoría: ${escaparHTML(producto.categoria)}</p>
          <button
            class="btn-deseo${seleccionado ? " seleccionado" : ""}"
            data-id="${escaparHTML(producto.id)}"
            aria-label="Agregar o quitar de la lista de deseos"
          >${seleccionado ? "♥" : "♡"}</button>
        </article>
      `;
    })
    .join("");
};

// Actualiza el número visible de productos favoritos.
const actualizarContador = () => {
  contador.textContent = `Deseos: ${deseos.length}`;
};

mostrarCatalogo();
actualizarContador();

// Un solo evento controla todos los botones mediante delegación.
catalogo.addEventListener("click", (evento) => {
  const boton = evento.target.closest(".btn-deseo");

  if (!boton || !catalogo.contains(boton)) {
    return;
  }

  const idProducto = Number(boton.dataset.id);

  if (deseos.includes(idProducto)) {
    deseos = deseos.filter((id) => id !== idProducto);
    boton.textContent = "♡";
    boton.classList.remove("seleccionado");
  } else {
    deseos = [...deseos, idProducto];
    boton.textContent = "♥";
    boton.classList.add("seleccionado");
  }

  guardarDeseos(deseos);
  actualizarContador();
});
