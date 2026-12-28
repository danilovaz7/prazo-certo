import type { Item } from "./tipos.js";
import { diasParaVencer } from "./prazos.js";

const hoje = new Date(2026, 11, 23); // 23/12/2026

const itens: Item[] = [
  { id: 1, titulo: "CNH", categoria: "documento", vencimento: "2026-12-25", avisarDiasAntes: 30 },
  { id: 2, titulo: "Conta de luz", categoria: "conta", vencimento: "2026-12-23", avisarDiasAntes: 3 },
  { id: 3, titulo: "Garantia do celular", categoria: "garantia", vencimento: "2026-12-20", avisarDiasAntes: 15 },
];

for (const item of itens) {
  console.log(item.titulo, "→", diasParaVencer(item, hoje), "dias");
}