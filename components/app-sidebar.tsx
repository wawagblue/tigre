"use client"

import Link from "next/link"
import { usePathname } from "next/navigation"
import { CONSULTAS } from "@/lib/consultas-config"
import { cn } from "@/lib/utils"

export function AppSidebar() {
  const pathname = usePathname()

  return (
    <aside className="flex w-64 shrink-0 flex-col border-r border-border bg-sidebar">
      <div className="border-b border-border px-4 py-5">
        <p className="text-xs font-medium tracking-wider text-muted-foreground uppercase">
          Consultas
        </p>
        <p className="mt-1 text-sm text-muted-foreground">
          10 relatórios investigativos
        </p>
      </div>

      <nav className="flex-1 overflow-y-auto p-3">
        <ul className="space-y-1">
          {CONSULTAS.map((consulta) => {
            const href = `/consultas/${consulta.id}`
            const isActive = pathname === href
            const Icon = consulta.icon

            return (
              <li key={consulta.id}>
                <Link
                  href={href}
                  className={cn(
                    "flex items-center gap-3 rounded-lg px-3 py-2.5 text-sm transition-colors",
                    isActive
                      ? "bg-sidebar-accent text-sidebar-accent-foreground"
                      : "text-sidebar-foreground hover:bg-sidebar-accent/60"
                  )}
                >
                  <span
                    className={cn(
                      "flex size-8 shrink-0 items-center justify-center rounded-md",
                      isActive
                        ? "bg-primary/15 text-primary"
                        : "bg-muted text-muted-foreground"
                    )}
                  >
                    <Icon className="size-4" />
                  </span>
                  <span className="min-w-0 flex-1">
                    <span className="block font-mono text-[10px] text-muted-foreground">
                      {String(consulta.id).padStart(2, "0")}
                    </span>
                    <span className="line-clamp-2 leading-snug font-medium">
                      {consulta.titulo}
                    </span>
                  </span>
                </Link>
              </li>
            )
          })}
        </ul>
      </nav>
    </aside>
  )
}
