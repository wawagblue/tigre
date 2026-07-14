"use client"

import { useEffect } from "react"
import { Database } from "lucide-react"
import { Button } from "@/components/ui/button"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"

export default function DashboardError({
  error,
  reset,
}: {
  error: Error & { digest?: string }
  reset: () => void
}) {
  useEffect(() => {
    console.error(error)
  }, [error])

  return (
    <div className="flex flex-1 items-center justify-center p-6">
      <Card className="max-w-lg">
        <CardHeader>
          <div className="mb-2 flex size-10 items-center justify-center rounded-lg bg-destructive/15">
            <Database className="size-5 text-destructive" />
          </div>
          <CardTitle>Erro de conexão com o banco</CardTitle>
          <CardDescription>
            {error.message ||
              "Não foi possível carregar os dados do sistema investigativo."}
          </CardDescription>
        </CardHeader>
        <CardContent className="space-y-4">
          <div className="rounded-lg border bg-muted/40 p-4 text-sm text-muted-foreground">
            <p className="font-medium text-foreground">Como resolver:</p>
            <ol className="mt-2 list-decimal space-y-1 pl-5">
              <li>Crie o arquivo <code>.env.local</code> na raiz do projeto</li>
              <li>Adicione <code>DATABASE_URL=postgresql://...</code></li>
              <li>Reinicie o servidor com <code>npm run dev</code></li>
            </ol>
          </div>
          <Button onClick={reset}>Tentar novamente</Button>
        </CardContent>
      </Card>
    </div>
  )
}
