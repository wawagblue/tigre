import { CountBar } from "@/components/count-bar"
import { Vazio } from "@/components/consultas/vazio"
import { consulta08 } from "@/lib/queries"
import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from "@/components/ui/table"

export async function Consulta08View() {
  const dados = await consulta08()

  if (dados.length === 0) {
    return <Vazio texto="Nenhum caso resolvido registrado." />
  }

  const maxDet = Math.max(...dados.map((r) => Number(r.total_resolvidos)), 1)

  return (
    <Table>
      <TableHeader>
        <TableRow>
          <TableHead>Detetive</TableHead>
          <TableHead>Especialidade</TableHead>
          <TableHead className="text-right">Resolvidos</TableHead>
        </TableRow>
      </TableHeader>
      <TableBody>
        {dados.map((r) => (
          <TableRow key={r.nome}>
            <TableCell className="font-medium">{r.nome}</TableCell>
            <TableCell className="text-muted-foreground">{r.especialidade ?? "—"}</TableCell>
            <TableCell>
              <div className="flex justify-end">
                <CountBar value={Number(r.total_resolvidos)} max={maxDet} />
              </div>
            </TableCell>
          </TableRow>
        ))}
      </TableBody>
    </Table>
  )
}
