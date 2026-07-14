import { Database } from "lucide-react"

export function DbErrorBanner({ message }: { message: string }) {
  return (
    <div className="border-b border-destructive/30 bg-destructive/10 px-4 py-3 md:px-6">
      <div className="mx-auto flex max-w-4xl items-start gap-3">
        <Database className="mt-0.5 size-4 shrink-0 text-destructive" />
        <div className="space-y-1 text-sm">
          <p className="font-medium text-destructive">Banco de dados indisponível</p>
          <p className="text-muted-foreground">{message}</p>
          <p className="text-muted-foreground">
            Crie o arquivo <code className="text-foreground">.env.local</code> com{" "}
            <code className="text-foreground">DATABASE_URL=postgresql://...</code> e reinicie o
            servidor.
          </p>
        </div>
      </div>
    </div>
  )
}
