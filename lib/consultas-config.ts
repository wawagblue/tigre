import {
  BadgeCheck,
  BarChart3,
  Calendar,
  Clock,
  Dna,
  FileSearch,
  MapPin,
  MessageSquareQuote,
  UserSearch,
  Users,
  type LucideIcon,
} from "lucide-react"

export interface ConsultaConfig {
  id: number
  slug: string
  titulo: string
  situacao: string
  icon: LucideIcon
}

export const CONSULTAS: ConsultaConfig[] = [
  {
    id: 1,
    slug: "crimes-20-anos",
    titulo: "Crimes não resolvidos há mais de 20 anos",
    situacao:
      "Um jornalista investigativo deseja listar os crimes não resolvidos registrados há mais de duas décadas.",
    icon: Clock,
  },
  {
    id: 2,
    slug: "casos-evidencias",
    titulo: "Casos com maior número de evidências",
    situacao:
      "Um detetive quer saber quais casos possuem o maior número de evidências documentadas.",
    icon: FileSearch,
  },
  {
    id: 3,
    slug: "suspeitos-reincidentes",
    titulo: "Suspeitos em múltiplos casos arquivados",
    situacao:
      "O FBI deseja identificar suspeitos que aparecem em mais de um caso arquivado.",
    icon: Users,
  },
  {
    id: 4,
    slug: "testemunhas-confiaveis",
    titulo: "Testemunhas de alta confiabilidade",
    situacao:
      "Um investigador deseja encontrar testemunhas cujos depoimentos foram considerados altamente confiáveis.",
    icon: MessageSquareQuote,
  },
  {
    id: 5,
    slug: "cidades-arquivados",
    titulo: "Cidades com mais crimes arquivados",
    situacao:
      "Um comitê de segurança quer saber quais cidades possuem o maior número de crimes arquivados.",
    icon: MapPin,
  },
  {
    id: 6,
    slug: "evidencias-recentes",
    titulo: "Evidências dos últimos 6 meses",
    situacao:
      "Uma equipe forense deseja revisar as evidências mais recentes adicionadas ao banco de dados.",
    icon: Calendar,
  },
  {
    id: 7,
    slug: "evidencias-dna",
    titulo: "Evidências com análise de DNA",
    situacao:
      "Nova tecnologia permite reanalisar DNA antigo. Os investigadores querem saber quais evidências contêm material genético.",
    icon: Dna,
  },
  {
    id: 8,
    slug: "detetives-resolvidos",
    titulo: "Detetives com mais casos resolvidos",
    situacao:
      "O departamento de justiça deseja saber quais detetives têm o maior número de casos resolvidos.",
    icon: BadgeCheck,
  },
  {
    id: 9,
    slug: "casos-por-suspeito",
    titulo: "Casos por suspeito específico",
    situacao:
      "A polícia quer reabrir investigações relacionadas a um suspeito. Selecione um suspeito para ver seus casos não resolvidos.",
    icon: UserSearch,
  },
  {
    id: 10,
    slug: "perfil-vitimas",
    titulo: "Perfil das vítimas por ocupação",
    situacao:
      "O governo quer entender o perfil das vítimas: idade média e ocupação das vítimas registradas.",
    icon: BarChart3,
  },
]

export function getConsultaById(id: number): ConsultaConfig | undefined {
  return CONSULTAS.find((c) => c.id === id)
}
