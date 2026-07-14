import { Badge } from "@/components/ui/badge"
import { Vazio } from "@/components/consultas/vazio"
import { consulta03 } from "@/lib/queries"
import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from "@/components/ui/table"

export async function Consulta03View() {
  const dados = await consulta03()

  if (dados.length === 0) {
    return <Vazio texto="Nenhum suspeito reincidente." />
  }

  return (
    <Table>
      <TableHeader>
        <TableRow>
          <TableHead>Suspeito</TableHead>
          <TableHead>Apelido</TableHead>
          <TableHead className="text-right">Casos</TableHead>
        </TableRow>
      </TableHeader>
      <TableBody>
        {dados.map((r) => (
          <TableRow key={r.nome}>
            <TableCell className="font-medium">{r.nome}</TableCell>
            <TableCell className="text-muted-foreground">
              {r.apelido ? `"${r.apelido}"` : "—"}
            </TableCell>
            <TableCell className="text-right">
              <Badge className="border-transparent bg-destructive/15 font-mono text-destructive">
                {r.qtd_casos}
              </Badge>
            </TableCell>
          </TableRow>
        ))}
      </TableBody>
    </Table>
  )
}
