export function formatarData(data: string | Date): string {
  const d = typeof data === "string" ? new Date(data) : data
  if (Number.isNaN(d.getTime())) return "—"
  return d.toLocaleDateString("pt-BR", {
    day: "2-digit",
    month: "2-digit",
    year: "numeric",
    timeZone: "UTC",
  })
}

export function anosAtras(data: string | Date): number {
  const d = typeof data === "string" ? new Date(data) : data
  const diff = Date.now() - d.getTime()
  return Math.floor(diff / (1000 * 60 * 60 * 24 * 365.25))
}
