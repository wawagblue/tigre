import { AppSidebar } from "@/components/app-sidebar"
import { DashboardHeader } from "@/components/dashboard-header"
import { DbErrorBanner } from "@/components/db-error-banner"
import { getResumo } from "@/lib/queries"

export const dynamic = "force-dynamic"

const KPIS_VAZIOS = [
  { label: "Casos totais", value: 0 },
  { label: "Não resolvidos", value: 0 },
  { label: "Evidências", value: 0 },
  { label: "Suspeitos", value: 0 },
  { label: "Testemunhas", value: 0 },
  { label: "Vítimas", value: 0 },
]

export default async function DashboardLayout({
  children,
}: {
  children: React.ReactNode
}) {
  let kpis = KPIS_VAZIOS
  let dbError: string | null = null

  try {
    const resumo = await getResumo()
    kpis = [
      { label: "Casos totais", value: resumo.totalCasos },
      { label: "Não resolvidos", value: resumo.naoResolvidos },
      { label: "Evidências", value: resumo.totalEvidencias },
      { label: "Suspeitos", value: resumo.totalSuspeitos },
      { label: "Testemunhas", value: resumo.totalTestemunhas },
      { label: "Vítimas", value: resumo.totalVitimas },
    ]
  } catch (error) {
    dbError =
      error instanceof Error
        ? error.message
        : "Não foi possível conectar ao PostgreSQL."
  }

  return (
    <div className="flex min-h-screen bg-background">
      <AppSidebar />
      <div className="flex min-w-0 flex-1 flex-col">
        <DashboardHeader kpis={kpis} />
        {dbError && <DbErrorBanner message={dbError} />}
        <main className="flex-1 overflow-y-auto">{children}</main>
      </div>
    </div>
  )
}
