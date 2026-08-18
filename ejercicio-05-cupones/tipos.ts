// Forma que debe tener un cupón de TechCart.
export interface Cupon {
  codigo: string;
  tipo: "porcentaje" | "monto";
  valor: number;
  expira?: string;
}
