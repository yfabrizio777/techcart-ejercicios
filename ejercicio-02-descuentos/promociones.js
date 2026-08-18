// Crea una copia del producto con el descuento aplicado.
const conDescuento = (producto, porcentaje) => ({
  ...producto,
  precioOriginal: producto.precio,
  precio: producto.precio - producto.precio * (porcentaje / 100)
});

// Devuelve los datos principales del producto en varias líneas.
const resumen = ({
  nombre: nombreProducto,
  marca = "Genérica",
  precio
}) => `Producto: ${nombreProducto}
Marca: ${marca}
Precio: S/ ${precio.toFixed(2)}`;

// Une cualquier cantidad de listas en un nuevo array.
const combinar = (...listas) =>
  listas.reduce((productosUnidos, lista) => [...productosUnidos, ...lista], []);

export { conDescuento, resumen, combinar };
