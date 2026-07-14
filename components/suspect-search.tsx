"use client"

import { useState, useTransition } from "react"
import { buscarCasosPorSuspeito } from "@/app/actions"
import { StatusBadge } from "@/components/status-badge"
import { formatarData } from "@/lib/format"
import type { StatusCaso } from "@/lib/queries"
import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from "@/components/ui/table"

interface Suspeito {
  id_suspeito: number
  nome: string
  apelido: string | null
}

interface CasoResultado {
  id_caso: number
  nome_caso: string
  data_ocorrido: string
  status: StatusCaso
  ligacao_crime: string | null
}

export function SuspectSearch({ suspeitos }: { suspeitos: Suspeito[] }) {
  const [selecionado, setSelecionado] = useState<number | "">("")
  const [resultados, setResultados] = useState<CasoResultado[] | null>(null)
  const [isPending, startTransition] = useTransition()

  function handleChange(value: string) {
    const id = value ? Number(value) : ""
    setSelecionado(id)
    if (!id) {
      setResultados(null)
      return
    }
    startTransition(async () => {
      const dados = await buscarCasosPorSuspeito(Number(id))
      setResultados(dados)
    })
  }

  return (
    <div className="space-y-4">
      <div className="flex flex-col gap-2">
        <label htmlFor="suspeito-select" className="text-sm font-medium text-foreground">
          Selecione um suspeito
        </label>
        <select
          id="suspeito-select"
          value={selecionado}
          onChange={(e) => handleChange(e.target.value)}
          className="h-10 w-full rounded-md border border-input bg-background px-3 text-sm outline-none focus-visible:ring-2 focus-visible:ring-ring"
        >
          <option value="">— Escolha um suspeito —</option>
          {suspeitos.map((s) => (
            <option key={s.id_suspeito} value={s.id_suspeito}>
              {s.nome}
              {s.apelido ? ` ("${s.apelido}")` : ""}
            </option>
          ))}
        </select>
      </div>

      {isPending && <p className="text-sm text-muted-foreground">Buscando casos...</p>}

      {!isPending && resultados !== null && resultados.length === 0 && (
        <p className="text-sm text-muted-foreground">
          Nenhum caso não resolvido associado a este suspeito.
        </p>
      )}

      {!isPending && resultados && resultados.length > 0 && (
        <div className="rounded-md border">
          <Table>
            <TableHeader>
              <TableRow>
                <TableHead>Caso</TableHead>
                <TableHead>Data</TableHead>
                <TableHead>Ligação com o crime</TableHead>
                <TableHead className="text-right">Status</TableHead>
              </TableRow>
            </TableHeader>
            <TableBody>
              {resultados.map((c) => (
                <TableRow key={c.id_caso}>
                  <TableCell className="font-medium">{c.nome_caso}</TableCell>
                  <TableCell className="font-mono text-xs text-muted-foreground">
                    {formatarData(c.data_ocorrido)}
                  </TableCell>
                  <TableCell className="text-muted-foreground">{c.ligacao_crime ?? "—"}</TableCell>
                  <TableCell className="text-right">
                    <StatusBadge status={c.status} />
                  </TableCell>
                </TableRow>
              ))}
            </TableBody>
          </Table>
        </div>
      )}
    </div>
  )
}
