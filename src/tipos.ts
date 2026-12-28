export type Categoria = "documento" | "conta" | "garantia" | "contrato";

export interface Item {
  id: number;
  titulo: string;
  categoria: Categoria;
  vencimento: string; // formato "AAAA-MM-DD", ex.: "2027-03-14"
  avisarDiasAntes: number;
}