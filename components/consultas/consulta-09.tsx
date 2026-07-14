import { SuspectSearch } from "@/components/suspect-search"
import { listarSuspeitos } from "@/lib/queries"

export async function Consulta09View() {
  const suspeitos = await listarSuspeitos()
  return <SuspectSearch suspeitos={suspeitos} />
}
