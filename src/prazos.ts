import type { Item } from "./tipos.js";

const UM_DIA = 24 * 60 * 60 * 1000;

export function diasParaVencer(item: Item, hoje: Date = new Date()): number {
  const vencimento = new Date(item.vencimento + "T00:00:00");
  const inicioDeHoje = new Date(hoje.getFullYear(), hoje.getMonth(), hoje.getDate());
  return Math.round((vencimento.getTime() - inicioDeHoje.getTime()) / UM_DIA);
}