import type { LucideIcon } from "lucide-react"
import {
  History,
  FileSearch,
  UsersRound,
  ShieldCheck,
  MapPin,
  CalendarClock,
  Dna,
  Award,
  UserSearch,
  HeartPulse,
} from "lucide-react"

export type ConsultaMeta = {
  slug: string
  numero: number
  nome: string
  titulo: string
  situacao: string
  icon: LucideIcon
}

export const consultasMeta: ConsultaMeta[] = [
  {
    slug: "crimes-antigos",
    numero: 1,
    nome: "Crimes antigos",
    titulo: "Crimes não resolvidos há mais de 20 anos",
    situacao:
      "Um jornalista investigativo deseja listar os crimes não resolvidos registrados há mais de duas décadas.",
    icon: History,
  },
  {
    slug: "mais-evidencias",
    numero: 2,
    nome: "Mais evidências",
    titulo: "Casos com maior número de evidências",
    situacao: "Um detetive quer saber quais casos possuem o maior número de evidências documentadas.",
    icon: FileSearch,
  },
  {
    slug: "suspeitos-reincidentes",
    numero: 3,
    nome: "Reincidentes",
    titulo: "Suspeitos em múltiplos casos arquivados",
    situacao: "O FBI deseja identificar suspeitos que aparecem em mais de um caso arquivado.",
    icon: UsersRound,
  },
  {
    slug: "testemunhas-confiaveis",
    numero: 4,
    nome: "Testemunhas",
    titulo: "Testemunhas de alta confiabilidade",
    situacao:
      "Um investigador deseja encontrar testemunhas cujos depoimentos foram considerados altamente confiáveis.",
    icon: ShieldCheck,
  },
  {
    slug: "cidades",
    numero: 5,
    nome: "Cidades",
    titulo: "Cidades com mais crimes arquivados",
    situacao: "Um comitê de segurança quer saber quais cidades possuem o maior número de crimes arquivados.",
    icon: MapPin,
  },
  {
    slug: "evidencias-recentes",
    numero: 6,
    nome: "Recentes",
    titulo: "Evidências dos últimos 6 meses",
    situacao: "Uma equipe forense deseja revisar as evidências mais recentes adicionadas ao banco de dados.",
    icon: CalendarClock,
  },
  {
    slug: "dna",
    numero: 7,
    nome: "Análise de DNA",
    titulo: "Evidências com análise de DNA",
    situacao:
      "Nova tecnologia permite reanalisar DNA antigo. Os investigadores querem saber quais evidências contêm material genético.",
    icon: Dna,
  },
  {
    slug: "detetives",
    numero: 8,
    nome: "Detetives",
    titulo: "Detetives com mais casos resolvidos",
    situacao: "O departamento de justiça deseja saber quais detetives têm o maior número de casos resolvidos.",
    icon: Award,
  },
  {
    slug: "por-suspeito",
    numero: 9,
    nome: "Por suspeito",
    titulo: "Casos por suspeito específico",
    situacao:
      "A polícia quer reabrir investigações relacionadas a um suspeito. Selecione um suspeito para ver seus casos não resolvidos.",
    icon: UserSearch,
  },
  {
    slug: "perfil-vitimas",
    numero: 10,
    nome: "Perfil vítimas",
    titulo: "Perfil das vítimas por ocupação",
    situacao:
      "O governo quer entender o perfil das vítimas: idade média e ocupação das vítimas registradas.",
    icon: HeartPulse,
  },
]

export function getConsultaBySlug(slug: string) {
  return consultasMeta.find((c) => c.slug === slug)
}
