const botonComparar = document.querySelector("#btn-comparar");
const resultados = document.querySelector("#resultados");

const urlLaptops = "https://dummyjson.com/products/category/laptops";
const urlSmartphones = "https://dummyjson.com/products/category/smartphones";

// Formatea los precios en soles peruanos.
const formatoMoneda = new Intl.NumberFormat("es-PE", {
  style: "currency",
  currency: "PEN"
});

// Calcula el promedio de precios de una lista.
const calcularPromedio = (productos) => {
  const suma = productos.reduce((total, producto) => total + producto.price, 0);
  return suma / productos.length;
};

// Solicita y compara las dos categorías.
const compararCategorias = async () => {
  resultados.className = "estado cargando";
  resultados.innerHTML = "<p>Cargando comparación...</p>";
  botonComparar.disabled = true;

  try {
    // Las dos peticiones comienzan juntas.
    const [respuestaLaptops, respuestaSmartphones] = await Promise.all([
      fetch(urlLaptops),
      fetch(urlSmartphones)
    ]);

    if (!respuestaLaptops.ok || !respuestaSmartphones.ok) {
      throw new Error("Una de las respuestas del servidor no fue correcta.");
    }

    const [datosLaptops, datosSmartphones] = await Promise.all([
      respuestaLaptops.json(),
      respuestaSmartphones.json()
    ]);

    const promedioLaptops = calcularPromedio(datosLaptops.products);
    const promedioSmartphones = calcularPromedio(datosSmartphones.products);
    const diferencia = Math.abs(promedioLaptops - promedioSmartphones);

    let categoriaMayor = "Ambas categorías tienen el mismo promedio";

    if (promedioLaptops > promedioSmartphones) {
      categoriaMayor = "Laptops tiene el precio promedio más alto";
    } else if (promedioSmartphones > promedioLaptops) {
      categoriaMayor = "Smartphones tiene el precio promedio más alto";
    }

    resultados.className = "estado listo";
    resultados.innerHTML = `
      <p><strong>Promedio de laptops:</strong> ${formatoMoneda.format(promedioLaptops)}</p>
      <p><strong>Promedio de smartphones:</strong> ${formatoMoneda.format(promedioSmartphones)}</p>
      <p><strong>Resultado:</strong> ${categoriaMayor}</p>
      <p><strong>Diferencia:</strong> ${formatoMoneda.format(diferencia)}</p>
    `;
  } catch (error) {
    console.warn("Error al comparar las categorías:", error);

    resultados.className = "estado error";
    resultados.innerHTML = `
      <p>No se pudo realizar la comparación. Revisa tu conexión e inténtalo nuevamente.</p>
      <button id="btn-reintentar" type="button">Reintentar</button>
    `;

    const botonReintentar = document.querySelector("#btn-reintentar");
    botonReintentar.addEventListener("click", compararCategorias);
  } finally {
    botonComparar.disabled = false;
  }
};

botonComparar.addEventListener("click", compararCategorias);
