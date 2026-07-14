import { StatusBadge } from "@/components/status-badge"
import { Vazio } from "@/components/consultas/vazio"
import { formatarData, anosAtras } from "@/lib/format"
import { consulta01 } from "@/lib/queries"
import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from "@/components/ui/table"

export async function Consulta01View() {
  const dados = await consulta01()

  if (dados.length === 0) {
    return <Vazio texto="Nenhum caso encontrado." />
  }

  return (
    <Table>
      <TableHeader>
        <TableRow>
          <TableHead className="w-12">ID</TableHead>
          <TableHead>Caso</TableHead>
          <TableHead>Data</TableHead>
          <TableHead className="text-right">Status</TableHead>
        </TableRow>
      </TableHeader>
      <TableBody>
        {dados.map((r) => (
          <TableRow key={r.id_caso}>
            <TableCell className="font-mono text-xs text-muted-foreground">
              #{r.id_caso}
            </TableCell>
            <TableCell className="font-medium">
              {r.nome_caso}
              <span className="ml-2 text-xs text-muted-foreground">
                ({anosAtras(r.data_ocorrido)} anos)
              </span>
            </TableCell>
            <TableCell className="font-mono text-xs text-muted-foreground">
              {formatarData(r.data_ocorrido)}
            </TableCell>
            <TableCell className="text-right">
              <StatusBadge status={r.status} />
            </TableCell>
          </TableRow>
        ))}
      </TableBody>
    </Table>
  )
}
