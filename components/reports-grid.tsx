import { QueryCard } from "@/components/query-card"
import { StatusBadge } from "@/components/status-badge"
import { CountBar } from "@/components/count-bar"
import { SuspectSearch } from "@/components/suspect-search"
import { Badge } from "@/components/ui/badge"
import { formatarData, anosAtras } from "@/lib/format"
import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from "@/components/ui/table"
import {
  consulta01,
  consulta02,
  consulta03,
  consulta04,
  consulta05,
  consulta06,
  consulta07,
  consulta08,
  consulta10,
  listarSuspeitos,
} from "@/lib/queries"

function Vazio({ texto }: { texto: string }) {
  return <p className="text-sm text-muted-foreground">{texto}</p>
}

export async function ReportsGrid() {
  const [c1, c2, c3, c4, c5, c6, c7, c8, c10, suspeitos] = await Promise.all([
    consulta01(),
    consulta02(),
    consulta03(),
    consulta04(),
    consulta05(),
    consulta06(),
    consulta07(),
    consulta08(),
    consulta10(),
    listarSuspeitos(),
  ])

  const maxEvid = Math.max(...c2.map((r) => Number(r.total_evidencias)), 1)
  const maxCidade = Math.max(...c5.map((r) => Number(r.total_arquivados)), 1)
  const maxDet = Math.max(...c8.map((r) => Number(r.total_resolvidos)), 1)

  return (
    <div className="grid grid-cols-1 gap-4 lg:grid-cols-2">
      {/* 1 */}
      <QueryCard
        numero={1}
        titulo="Crimes não resolvidos há mais de 20 anos"
        situacao="Um jornalista investigativo deseja listar os crimes não resolvidos registrados há mais de duas décadas."
      >
        {c1.length === 0 ? (
          <Vazio texto="Nenhum caso encontrado." />
        ) : (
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
              {c1.map((r) => (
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
        )}
      </QueryCard>

      {/* 2 */}
      <QueryCard
        numero={2}
        titulo="Casos com maior número de evidências"
        situacao="Um detetive quer saber quais casos possuem o maior número de evidências documentadas."
      >
        <Table>
          <TableHeader>
            <TableRow>
              <TableHead>Caso</TableHead>
              <TableHead className="text-right">Evidências</TableHead>
            </TableRow>
          </TableHeader>
          <TableBody>
            {c2.map((r) => (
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
      </QueryCard>

      {/* 3 */}
      <QueryCard
        numero={3}
        titulo="Suspeitos em múltiplos casos arquivados"
        situacao="O FBI deseja identificar suspeitos que aparecem em mais de um caso arquivado."
      >
        {c3.length === 0 ? (
          <Vazio texto="Nenhum suspeito reincidente." />
        ) : (
          <Table>
            <TableHeader>
              <TableRow>
                <TableHead>Suspeito</TableHead>
                <TableHead>Apelido</TableHead>
                <TableHead className="text-right">Casos</TableHead>
              </TableRow>
            </TableHeader>
            <TableBody>
              {c3.map((r) => (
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
        )}
      </QueryCard>

      {/* 4 */}
      <QueryCard
        numero={4}
        titulo="Testemunhas de alta confiabilidade"
        situacao="Um investigador deseja encontrar testemunhas cujos depoimentos foram considerados altamente confiáveis."
      >
        <Table>
          <TableHeader>
            <TableRow>
              <TableHead>Testemunha</TableHead>
              <TableHead>Depoimento</TableHead>
            </TableRow>
          </TableHeader>
          <TableBody>
            {c4.map((r, i) => (
              <TableRow key={`${r.nome}-${i}`}>
                <TableCell className="whitespace-nowrap font-medium align-top">{r.nome}</TableCell>
                <TableCell className="text-pretty text-muted-foreground">{r.depoimento}</TableCell>
              </TableRow>
            ))}
          </TableBody>
        </Table>
      </QueryCard>

      {/* 5 */}
      <QueryCard
        numero={5}
        titulo="Cidades com mais crimes arquivados"
        situacao="Um comitê de segurança quer saber quais cidades possuem o maior número de crimes arquivados."
      >
        <Table>
          <TableHeader>
            <TableRow>
              <TableHead>Cidade</TableHead>
              <TableHead className="text-right">Casos arquivados</TableHead>
            </TableRow>
          </TableHeader>
          <TableBody>
            {c5.map((r) => (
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
      </QueryCard>

      {/* 6 */}
      <QueryCard
        numero={6}
        titulo="Evidências dos últimos 6 meses"
        situacao="Uma equipe forense deseja revisar as evidências mais recentes adicionadas ao banco de dados."
      >
        {c6.length === 0 ? (
          <Vazio texto="Nenhuma evidência recente." />
        ) : (
          <Table>
            <TableHeader>
              <TableRow>
                <TableHead>Evidência</TableHead>
                <TableHead>Local</TableHead>
                <TableHead>Data</TableHead>
              </TableRow>
            </TableHeader>
            <TableBody>
              {c6.map((r, i) => (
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
        )}
      </QueryCard>

      {/* 7 */}
      <QueryCard
        numero={7}
        titulo="Evidências com análise de DNA"
        situacao="Nova tecnologia permite reanalisar DNA antigo. Os investigadores querem saber quais evidências contêm material genético."
      >
        <Table>
          <TableHeader>
            <TableRow>
              <TableHead>Evidência</TableHead>
              <TableHead>Data</TableHead>
              <TableHead>Análise forense</TableHead>
            </TableRow>
          </TableHeader>
          <TableBody>
            {c7.map((r, i) => (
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
      </QueryCard>

      {/* 8 */}
      <QueryCard
        numero={8}
        titulo="Detetives com mais casos resolvidos"
        situacao="O departamento de justiça deseja saber quais detetives têm o maior número de casos resolvidos."
      >
        {c8.length === 0 ? (
          <Vazio texto="Nenhum caso resolvido registrado." />
        ) : (
          <Table>
            <TableHeader>
              <TableRow>
                <TableHead>Detetive</TableHead>
                <TableHead>Especialidade</TableHead>
                <TableHead className="text-right">Resolvidos</TableHead>
              </TableRow>
            </TableHeader>
            <TableBody>
              {c8.map((r) => (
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
        )}
      </QueryCard>

      {/* 9 */}
      <QueryCard
        numero={9}
        titulo="Casos por suspeito específico"
        situacao="A polícia quer reabrir investigações relacionadas a um suspeito. Selecione um suspeito para ver seus casos não resolvidos."
      >
        <SuspectSearch suspeitos={suspeitos} />
      </QueryCard>

      {/* 10 */}
      <QueryCard
        numero={10}
        titulo="Perfil das vítimas por ocupação"
        situacao="O governo quer entender o perfil das vítimas: idade média e ocupação das vítimas registradas."
      >
        <Table>
          <TableHeader>
            <TableRow>
              <TableHead>Ocupação</TableHead>
              <TableHead className="text-right">Idade média</TableHead>
              <TableHead className="text-right">Vítimas</TableHead>
            </TableRow>
          </TableHeader>
          <TableBody>
            {c10.map((r, i) => (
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
      </QueryCard>
    </div>
  )
}
