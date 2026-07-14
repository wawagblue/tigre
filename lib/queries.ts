import "server-only"
import { query } from "./db"

/* ------------------------------------------------------------------ */
/* Tipos                                                               */
/* ------------------------------------------------------------------ */

export type StatusCaso = "arquivado" | "em_reabertura" | "em_andamento" | "resolvido"

/* ------------------------------------------------------------------ */
/* Resumo / KPIs do dashboard                                          */
/* ------------------------------------------------------------------ */

export async function getResumo() {
  const [row] = await query<{
    total_casos: string
    nao_resolvidos: string
    total_evidencias: string
    total_suspeitos: string
    total_testemunhas: string
    total_vitimas: string
  }>(`
    SELECT
      (SELECT COUNT(*) FROM caso) AS total_casos,
      (SELECT COUNT(*) FROM caso WHERE status <> 'resolvido') AS nao_resolvidos,
      (SELECT COUNT(*) FROM evidencia) AS total_evidencias,
      (SELECT COUNT(*) FROM suspeito) AS total_suspeitos,
      (SELECT COUNT(*) FROM testemunha) AS total_testemunhas,
      (SELECT COUNT(*) FROM vitima) AS total_vitimas
  `)
  return {
    totalCasos: Number(row.total_casos),
    naoResolvidos: Number(row.nao_resolvidos),
    totalEvidencias: Number(row.total_evidencias),
    totalSuspeitos: Number(row.total_suspeitos),
    totalTestemunhas: Number(row.total_testemunhas),
    totalVitimas: Number(row.total_vitimas),
  }
}

export async function getStatusDistribuicao() {
  return query<{ status: StatusCaso; total: string }>(`
    SELECT status, COUNT(*) AS total
    FROM caso
    GROUP BY status
    ORDER BY total DESC
  `)
}

/* ------------------------------------------------------------------ */
/* 1. Crimes não resolvidos registrados há mais de 20 anos             */
/* ------------------------------------------------------------------ */

export async function consulta01() {
  return query<{ id_caso: number; nome_caso: string; data_ocorrido: string; status: StatusCaso }>(`
    SELECT id_caso, nome_caso, data_ocorrido, status
    FROM caso
    WHERE status <> 'resolvido'
      AND data_ocorrido <= CURRENT_DATE - INTERVAL '20 years'
    ORDER BY data_ocorrido ASC
  `)
}

/* ------------------------------------------------------------------ */
/* 2. Casos com maior número de evidências documentadas                */
/* ------------------------------------------------------------------ */

export async function consulta02() {
  return query<{ nome_caso: string; total_evidencias: string }>(`
    SELECT c.nome_caso, COUNT(e.id_evidencia) AS total_evidencias
    FROM caso c
    LEFT JOIN evidencia e ON e.id_caso = c.id_caso
    GROUP BY c.id_caso, c.nome_caso
    ORDER BY total_evidencias DESC
  `)
}

/* ------------------------------------------------------------------ */
/* 3. Suspeitos que aparecem em mais de um caso arquivado              */
/* ------------------------------------------------------------------ */

export async function consulta03() {
  return query<{ nome: string; apelido: string | null; qtd_casos: string }>(`
    SELECT s.nome, s.apelido, COUNT(*) AS qtd_casos
    FROM suspeito s
    JOIN caso_suspeito cs ON cs.id_suspeito = s.id_suspeito
    JOIN caso c ON c.id_caso = cs.id_caso
    WHERE c.status = 'arquivado'
    GROUP BY s.id_suspeito, s.nome, s.apelido
    HAVING COUNT(*) > 1
    ORDER BY qtd_casos DESC
  `)
}

/* ------------------------------------------------------------------ */
/* 4. Testemunhas com depoimentos de alta confiabilidade               */
/* ------------------------------------------------------------------ */

export async function consulta04() {
  return query<{ nome: string; depoimento: string; contato: string | null }>(`
    SELECT nome, depoimento, contato
    FROM testemunha
    WHERE confiabilidade = 'alta'
    ORDER BY nome ASC
  `)
}

/* ------------------------------------------------------------------ */
/* 5. Cidades com maior número de crimes arquivados                    */
/* ------------------------------------------------------------------ */

export async function consulta05() {
  return query<{ cidade: string; total_arquivados: string }>(`
    SELECT cidade, COUNT(*) AS total_arquivados
    FROM caso
    WHERE status = 'arquivado'
    GROUP BY cidade
    ORDER BY total_arquivados DESC
  `)
}

/* ------------------------------------------------------------------ */
/* 6. Evidências descobertas nos últimos 6 meses                       */
/* ------------------------------------------------------------------ */

export async function consulta06() {
  return query<{
    descricao: string
    data_descoberta: string
    local_encontrado: string | null
    nome_caso: string
  }>(`
    SELECT e.descricao, e.data_descoberta, e.local_encontrado, c.nome_caso
    FROM evidencia e
    JOIN caso c ON c.id_caso = e.id_caso
    WHERE e.data_descoberta >= CURRENT_DATE - INTERVAL '6 months'
    ORDER BY e.data_descoberta DESC
  `)
}

/* ------------------------------------------------------------------ */
/* 7. Evidências com análise de DNA disponível                         */
/* ------------------------------------------------------------------ */

export async function consulta07() {
  return query<{ descricao: string; data_descoberta: string; analise_forense: string | null }>(`
    SELECT descricao, data_descoberta, analise_forense
    FROM evidencia
    WHERE possui_dna = TRUE
    ORDER BY data_descoberta DESC
  `)
}

/* ------------------------------------------------------------------ */
/* 8. Detetives com maior número de casos resolvidos                   */
/* ------------------------------------------------------------------ */

export async function consulta08() {
  return query<{ nome: string; especialidade: string | null; total_resolvidos: string }>(`
    SELECT d.nome, d.especialidade, COUNT(c.id_caso) AS total_resolvidos
    FROM detetive d
    JOIN caso_detetive cd ON cd.id_detetive = d.id_detetive
    JOIN caso c ON c.id_caso = cd.id_caso AND c.status = 'resolvido'
    GROUP BY d.id_detetive, d.nome, d.especialidade
    ORDER BY total_resolvidos DESC
  `)
}

/* ------------------------------------------------------------------ */
/* 9. Casos não resolvidos onde um suspeito específico foi mencionado  */
/* ------------------------------------------------------------------ */

export async function listarSuspeitos() {
  return query<{ id_suspeito: number; nome: string; apelido: string | null }>(`
    SELECT id_suspeito, nome, apelido FROM suspeito ORDER BY nome ASC
  `)
}

export async function consulta09(idSuspeito: number) {
  return query<{
    id_caso: number
    nome_caso: string
    data_ocorrido: string
    status: StatusCaso
    ligacao_crime: string | null
  }>(
    `
    SELECT c.id_caso, c.nome_caso, c.data_ocorrido, c.status, cs.ligacao_crime
    FROM caso c
    JOIN caso_suspeito cs ON cs.id_caso = c.id_caso
    WHERE cs.id_suspeito = $1
      AND c.status <> 'resolvido'
    ORDER BY c.data_ocorrido ASC
  `,
    [idSuspeito],
  )
}

/* ------------------------------------------------------------------ */
/* 10. Perfil das vítimas (idade média por ocupação)                   */
/* ------------------------------------------------------------------ */

export async function consulta10() {
  return query<{ ocupacao: string | null; idade_media: string | null; total_vitimas: string }>(`
    SELECT ocupacao,
           ROUND(AVG(idade), 1) AS idade_media,
           COUNT(*) AS total_vitimas
    FROM vitima
    GROUP BY ocupacao
    ORDER BY total_vitimas DESC
  `)
}

export async function getIdadeMediaGeral() {
  const [row] = await query<{ idade_media: string | null }>(`
    SELECT ROUND(AVG(idade), 1) AS idade_media FROM vitima
  `)
  return row?.idade_media ? Number(row.idade_media) : null
}
