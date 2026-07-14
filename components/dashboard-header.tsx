import { Card } from "@/components/ui/card"

interface Kpi {
  label: string
  value: number
}

export function DashboardHeader({ kpis }: { kpis: Kpi[] }) {
  return (
    <header className="border-b border-border bg-sidebar">
      <div className="mx-auto max-w-6xl px-4 py-8 md:px-6">
        <div className="flex items-center gap-3">
          <div className="flex size-10 items-center justify-center rounded-lg bg-primary/15">
            <svg
              className="size-5 text-primary"
              viewBox="0 0 24 24"
              fill="none"
              stroke="currentColor"
              strokeWidth="2"
              strokeLinecap="round"
              strokeLinejoin="round"
              aria-hidden="true"
            >
              <circle cx="11" cy="11" r="7" />
              <path d="m21 21-4.3-4.3" />
            </svg>
          </div>
          <div>
            <h1 className="text-balance text-xl font-semibold tracking-tight md:text-2xl">
              Central de Crimes Não Resolvidos
            </h1>
            <p className="text-sm text-muted-foreground">
              Banco de dados investigativo de casos arquivados, suspeitos, testemunhas e evidências
            </p>
          </div>
        </div>

        <div className="mt-6 grid grid-cols-2 gap-3 md:grid-cols-3 lg:grid-cols-6">
          {kpis.map((kpi) => (
            <Card key={kpi.label} className="gap-1 p-4">
              <span className="font-mono text-2xl font-semibold tabular-nums text-foreground">
                {kpi.value}
              </span>
              <span className="text-xs leading-tight text-muted-foreground">{kpi.label}</span>
            </Card>
          ))}
        </div>
      </div>
    </header>
  )
}
