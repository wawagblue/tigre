import { formatarData } from "@/lib/format"
import { consulta07 } from "@/lib/queries"
import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from "@/components/ui/table"

export async function Consulta07View() {
  const dados = await consulta07()

  return (
    <Table>
      <TableHeader>
        <TableRow>
          <TableHead>Evidência</TableHead>
          <TableHead>Data</TableHead>
          <TableHead>Análise forense</TableHead>
        </TableRow>
      </TableHeader>
      <TableBody>
        {dados.map((r, i) => (
          <TableRow key={i}>
            <TableCell className="font-medium">
              <span className="mr-2 inline-flex items-center rounded bg-chart-2/15 px-1.5 py-0.5 font-mono text-[10px] font-semibold text-chart-2">
                DNA
              </span>
              {r.descricao}
            </TableCell>
            <TableCell className="font-mono text-xs text-muted-foreground">
              {formatarData(r.data_descoberta)}
            </TableCell>
            <TableCell className="text-muted-foreground">{r.analise_forense ?? "—"}</TableCell>
          </TableRow>
        ))}
      </TableBody>
    </Table>
  )
}
