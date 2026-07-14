"use server"

import { consulta09 } from "@/lib/queries"

export async function buscarCasosPorSuspeito(idSuspeito: number) {
  if (!idSuspeito) return []
  return consulta09(idSuspeito)
}
