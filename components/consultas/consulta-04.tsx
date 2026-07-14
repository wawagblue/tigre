import { consulta04 } from "@/lib/queries"
import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from "@/components/ui/table"

export async function Consulta04View() {
  const dados = await consulta04()

  return (
    <Table>
      <TableHeader>
        <TableRow>
          <TableHead>Testemunha</TableHead>
          <TableHead>Depoimento</TableHead>
        </TableRow>
      </TableHeader>
      <TableBody>
        {dados.map((r, i) => (
          <TableRow key={`${r.nome}-${i}`}>
            <TableCell className="whitespace-nowrap font-medium align-top">{r.nome}</TableCell>
            <TableCell className="text-pretty text-muted-foreground">{r.depoimento}</TableCell>
          </TableRow>
        ))}
      </TableBody>
    </Table>
  )
}
