import { DashboardHeader } from "@/components/dashboard-header"
import { ReportsGrid } from "@/components/reports-grid"
import { getResumo } from "@/lib/queries"

export const dynamic = "force-dynamic"

export default async function Page() {
  const resumo = await getResumo()

  const kpis = [
    { label: "Casos totais", value: resumo.totalCasos },
    { label: "Não resolvidos", value: resumo.naoResolvidos },
    { label: "Evidências", value: resumo.totalEvidencias },
    { label: "Suspeitos", value: resumo.totalSuspeitos },
    { label: "Testemunhas", value: resumo.totalTestemunhas },
    { label: "Vítimas", value: resumo.totalVitimas },
  ]

  return (
    <main className="min-h-screen bg-background">
      <DashboardHeader kpis={kpis} />
      <div className="mx-auto max-w-6xl px-4 py-8 md:px-6">
        <div className="mb-6">
          <h2 className="text-lg font-semibold tracking-tight">Relatórios e Consultas</h2>
          <p className="text-sm text-muted-foreground">
            As 10 consultas investigativas do sistema, executadas em tempo real sobre o banco de dados.
          </p>
        </div>
        <ReportsGrid />
      </div>
    </main>
  )
}
