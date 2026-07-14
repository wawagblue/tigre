import type { ReactNode } from "react"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"

interface QueryCardProps {
  numero: number
  titulo: string
  situacao: string
  children: ReactNode
}

export function QueryCard({ numero, titulo, situacao, children }: QueryCardProps) {
  return (
    <Card className="overflow-hidden">
      <CardHeader className="gap-2">
        <div className="flex items-start gap-3">
          <span className="flex size-8 shrink-0 items-center justify-center rounded-md bg-primary/15 font-mono text-sm font-semibold text-primary">
            {String(numero).padStart(2, "0")}
          </span>
          <div className="space-y-1">
            <CardTitle className="text-balance text-base leading-tight">{titulo}</CardTitle>
            <CardDescription className="text-pretty leading-relaxed">{situacao}</CardDescription>
          </div>
        </div>
      </CardHeader>
      <CardContent>{children}</CardContent>
    </Card>
  )
}
