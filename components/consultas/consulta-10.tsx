import { consulta10 } from "@/lib/queries"
import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from "@/components/ui/table"

export async function Consulta10View() {
  const dados = await consulta10()

  return (
    <Table>
      <TableHeader>
        <TableRow>
          <TableHead>Ocupação</TableHead>
          <TableHead className="text-right">Idade média</TableHead>
          <TableHead className="text-right">Vítimas</TableHead>
        </TableRow>
      </TableHeader>
      <TableBody>
        {dados.map((r, i) => (
          <TableRow key={i}>
            <TableCell className="font-medium">{r.ocupacao ?? "Não informada"}</TableCell>
            <TableCell className="text-right font-mono tabular-nums text-muted-foreground">
              {r.idade_media ?? "—"}
            </TableCell>
            <TableCell className="text-right font-mono tabular-nums text-muted-foreground">
              {r.total_vitimas}
            </TableCell>
          </TableRow>
        ))}
      </TableBody>
    </Table>
  )
}
