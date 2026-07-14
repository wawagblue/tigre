import { Badge } from "@/components/ui/badge"
import { cn } from "@/lib/utils"
import type { StatusCaso } from "@/lib/queries"

const CONFIG: Record<StatusCaso, { label: string; className: string }> = {
  arquivado: {
    label: "Arquivado",
    className: "border-transparent bg-muted text-muted-foreground",
  },
  em_reabertura: {
    label: "Em Reabertura",
    className: "border-transparent bg-primary/15 text-primary",
  },
  em_andamento: {
    label: "Em Andamento",
    className: "border-transparent bg-chart-2/15 text-chart-2",
  },
  resolvido: {
    label: "Resolvido",
    className: "border-transparent bg-chart-4/15 text-chart-4",
  },
}

export function StatusBadge({ status }: { status: StatusCaso }) {
  const config = CONFIG[status] ?? CONFIG.arquivado
  return <Badge className={cn("font-medium", config.className)}>{config.label}</Badge>
}
