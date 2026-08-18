import type { Cupon } from "./tipos";
import { aplicarCupon, leerCupon } from "./cupones";

// Cupones válidos para probar los dos tipos.
const cuponPorcentaje: Cupon = {
  codigo: "DESC20",
  tipo: "porcentaje",
  valor: 20
};

const cuponMonto: Cupon = {
  codigo: "MENOS50",
  tipo: "monto",
  valor: 50
};

console.log("Cupón de porcentaje:", aplicarCupon(100, cuponPorcentaje));
console.log("Cupón de monto:", aplicarCupon(100, cuponMonto));

// Un cupón vencido no cambia el total.
const cuponVencido: Cupon = {
  codigo: "VENCIDO",
  tipo: "porcentaje",
  valor: 30,
  expira: "2020-01-01"
};

console.log("Cupón vencido:", aplicarCupon(100, cuponVencido));

// El resultado nunca baja de cero.
const cuponGrande: Cupon = {
  codigo: "GRANDE",
  tipo: "monto",
  valor: 500
};

console.log("Descuento mayor que el total:", aplicarCupon(100, cuponGrande));

// Datos externos recibidos como texto JSON.
const textoCorrecto = `{
  "codigo": "OFERTA10",
  "tipo": "porcentaje",
  "valor": 10
}`;

const textoCorrupto = `{
  "codigo": "ERROR",
  "tipo": "regalo",
  "valor": "mucho"
}`;

const datoCorrecto: unknown = JSON.parse(textoCorrecto);
const datoCorrupto: unknown = JSON.parse(textoCorrupto);

console.log("JSON correcto:", leerCupon(datoCorrecto));
console.log("JSON corrupto:", leerCupon(datoCorrupto));
console.log("El programa continúa funcionando.");

// Resumen sencillo de un carrito con IGV.
const subtotal = 1000;
const igv = 0.18;
const totalConIgv = subtotal * (1 + igv);
const totalFinal = aplicarCupon(totalConIgv, cuponPorcentaje);

console.log("Total antes del cupón:", totalConIgv);
console.log("Cupón aplicado:", cuponPorcentaje);
console.log("Total después del cupón:", totalFinal);
