import { productos } from "./productos.js";
import { conDescuento, resumen, combinar } from "./promociones.js";

// Elegimos un producto para aplicar el descuento.
const productoElegido = productos[0];

console.log("Producto original antes:", productoElegido);

const productoConDescuento = conDescuento(productoElegido, 20);

console.log("Producto con descuento:", productoConDescuento);
console.log("Producto original después:", productoElegido);
console.log("Resumen del producto:\n" + resumen(productoConDescuento));

// Creamos otras listas para probar la función combinar.
const accesorios = [
  { nombre: "Webcam", precio: 150, marca: "Logitech" },
  { nombre: "Memoria USB", precio: 45, marca: "Kingston" }
];

const oficina = [
  { nombre: "Impresora", precio: 650, marca: "Epson" },
  { nombre: "Proyector", precio: 1200, marca: "BenQ" }
];

const todosLosProductos = combinar(productos, accesorios, oficina);

console.log("Listas combinadas:", todosLosProductos);
console.log("Lista de accesorios original:", accesorios);
console.log("Lista de oficina original:", oficina);
