import { CountBar } from "@/components/count-bar"
import { consulta05 } from "@/lib/queries"
import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from "@/components/ui/table"

export async function Consulta05View() {
  const dados = await consulta05()
  const maxCidade = Math.max(...dados.map((r) => Number(r.total_arquivados)), 1)

  return (
    <Table>
      <TableHeader>
        <TableRow>
          <TableHead>Cidade</TableHead>
          <TableHead className="text-right">Casos arquivados</TableHead>
        </TableRow>
      </TableHeader>
      <TableBody>
        {dados.map((r) => (
          <TableRow key={r.cidade}>
            <TableCell className="font-medium">{r.cidade}</TableCell>
            <TableCell>
              <div className="flex justify-end">
                <CountBar value={Number(r.total_arquivados)} max={maxCidade} />
              </div>
            </TableCell>
          </TableRow>
        ))}
      </TableBody>
    </Table>
  )
}
