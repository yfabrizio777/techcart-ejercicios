// Lista de productos disponibles en el inventario.
const productos = [
  { nombre: "Laptop", precio: 2500, stock: 4, categoria: "Computadoras" },
  { nombre: "Mouse", precio: 45, stock: 20, categoria: "Accesorios" },
  { nombre: "Teclado", precio: 90, stock: 8, categoria: "Accesorios" },
  { nombre: "Monitor", precio: 750, stock: 3, categoria: "Pantallas" },
  { nombre: "Audifonos", precio: 120, stock: 12, categoria: "Audio" },
  { nombre: "Webcam", precio: 160, stock: 5, categoria: "Video" },
  { nombre: "Impresora", precio: 680, stock: 2, categoria: "Oficina" },
  { nombre: "Memoria USB", precio: 35, stock: 30, categoria: "Almacenamiento" }
];

// Suma todas las unidades disponibles.
const unidadesTotales = (productos) =>
  productos.reduce((total, producto) => total + producto.stock, 0);

// Calcula el valor de cada producto y suma todo el inventario.
const valorInventario = (productos) =>
  productos.reduce(
    (total, producto) => total + producto.precio * producto.stock,
    0
  );

// Compara los precios para encontrar el producto mas caro.
const masCaro = (productos) =>
  productos.reduce((productoCaro, producto) =>
    producto.precio > productoCaro.precio ? producto : productoCaro
  );

// Filtra los productos con stock menor que el umbral.
const bajoStock = (productos, umbral) =>
  productos.filter((producto) => producto.stock < umbral);

// Crea un nuevo arreglo con una descripcion de cada producto.
const etiquetas = (productos) =>
  productos.map((producto) => `${producto.nombre} (S/ ${producto.precio})`);

// Mostramos el array antes de ejecutar las funciones.
console.log("Productos antes:", productos);

// Mostramos los resultados del reporte.
console.log("Unidades totales:", unidadesTotales(productos));
console.log("Valor del inventario:", valorInventario(productos));
console.log("Producto mas caro:", masCaro(productos));
console.log("Productos con bajo stock:", bajoStock(productos, 6));
console.log("Etiquetas:", etiquetas(productos));

// Mostramos el array nuevamente para comprobar que no cambio.
console.log("Productos despues:", productos);
