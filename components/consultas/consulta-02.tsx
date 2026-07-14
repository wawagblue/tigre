import { CountBar } from "@/components/count-bar"
import { consulta02 } from "@/lib/queries"
import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from "@/components/ui/table"

export async function Consulta02View() {
  const dados = await consulta02()
  const maxEvid = Math.max(...dados.map((r) => Number(r.total_evidencias)), 1)

  return (
    <Table>
      <TableHeader>
        <TableRow>
          <TableHead>Caso</TableHead>
          <TableHead className="text-right">Evidências</TableHead>
        </TableRow>
      </TableHeader>
      <TableBody>
        {dados.map((r) => (
          <TableRow key={r.nome_caso}>
            <TableCell className="font-medium">{r.nome_caso}</TableCell>
            <TableCell>
              <div className="flex justify-end">
                <CountBar value={Number(r.total_evidencias)} max={maxEvid} />
              </div>
            </TableCell>
          </TableRow>
        ))}
      </TableBody>
    </Table>
  )
}
