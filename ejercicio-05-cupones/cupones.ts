import type { Cupon } from "./tipos";

// Aplica un cupón sin modificar el total ni el cupón recibido.
export const aplicarCupon = (total: number, cupon: Cupon): number => {
  if (cupon.expira && new Date(cupon.expira) < new Date()) {
    return total;
  }

  let resultado: number;

  switch (cupon.tipo) {
    case "porcentaje":
      resultado = total - total * (cupon.valor / 100);
      break;
    case "monto":
      resultado = total - cupon.valor;
      break;
    default: {
      // Este caso genera un error de TypeScript si aparece otro tipo.
      const tipoNoEsperado: never = cupon.tipo;
      return tipoNoEsperado;
    }
  }

  return Math.max(0, resultado);
};

// Valida un dato externo antes de usarlo como cupón.
export const leerCupon = (crudo: unknown): Cupon | null => {
  if (typeof crudo !== "object" || crudo === null) {
    return null;
  }

  if (!("codigo" in crudo) || typeof crudo.codigo !== "string") {
    return null;
  }

  if (
    !("tipo" in crudo) ||
    (crudo.tipo !== "porcentaje" && crudo.tipo !== "monto")
  ) {
    return null;
  }

  if (!("valor" in crudo) || typeof crudo.valor !== "number") {
    return null;
  }

  let expira: string | undefined;

  if ("expira" in crudo) {
    if (typeof crudo.expira !== "string") {
      return null;
    }

    expira = crudo.expira;
  }

  const cupon: Cupon = {
    codigo: crudo.codigo,
    tipo: crudo.tipo,
    valor: crudo.valor
  };

  if (expira !== undefined) {
    return { ...cupon, expira };
  }

  return cupon;
};
