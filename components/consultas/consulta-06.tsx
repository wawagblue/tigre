import { Vazio } from "@/components/consultas/vazio"
import { formatarData } from "@/lib/format"
import { consulta06 } from "@/lib/queries"
import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from "@/components/ui/table"

export async function Consulta06View() {
  const dados = await consulta06()

  if (dados.length === 0) {
    return <Vazio texto="Nenhuma evidência recente." />
  }

  return (
    <Table>
      <TableHeader>
        <TableRow>
          <TableHead>Evidência</TableHead>
          <TableHead>Local</TableHead>
          <TableHead>Data</TableHead>
        </TableRow>
      </TableHeader>
      <TableBody>
        {dados.map((r, i) => (
          <TableRow key={i}>
            <TableCell className="font-medium">{r.descricao}</TableCell>
            <TableCell className="text-muted-foreground">{r.local_encontrado ?? "—"}</TableCell>
            <TableCell className="font-mono text-xs text-muted-foreground">
              {formatarData(r.data_descoberta)}
            </TableCell>
          </TableRow>
        ))}
      </TableBody>
    </Table>
  )
}
