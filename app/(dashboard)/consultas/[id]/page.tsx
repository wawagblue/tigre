import { notFound } from "next/navigation"
import { QueryCard } from "@/components/query-card"
import { CONSULTA_VIEWS } from "@/components/consultas"
import { getConsultaById } from "@/lib/consultas-config"
import ConsultaIAButton from "@/components/ConsultaIAButton"

export const dynamic = "force-dynamic"

interface PageProps {
  params: Promise<{ id: string }>
}

export default async function ConsultaPage({ params }: PageProps) {
  const { id } = await params
  const consultaId = Number(id)

  if (!Number.isInteger(consultaId) || consultaId < 1 || consultaId > 10) {
    notFound()
  }

  const consulta = getConsultaById(consultaId)
  const View = CONSULTA_VIEWS[consultaId]

  if (!consulta || !View) {
    notFound()
  }

  return (
    <div className="mx-auto max-w-4xl px-4 py-8 md:px-6">

      <ConsultaIAButton />

      <QueryCard
        numero={consulta.id}
        titulo={consulta.titulo}
        situacao={consulta.situacao}
      >
        <View />
      </QueryCard>

    </div>
  )
}