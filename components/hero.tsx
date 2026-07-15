import Link from "next/link";

export function Hero() {
  return (
    <section className="flex min-h-[80vh] items-center justify-center">

      <div className="mx-auto max-w-5xl px-6 text-center">

        <h1 className="mb-6 text-6xl font-black">

          <span className="text-primary">Tigre</span>

          <br />

          Intelligence

        </h1>

        <p className="mx-auto mb-10 max-w-2xl text-lg text-muted-foreground">

          Plataforma inteligente para consulta, organização e análise de
          ocorrências criminais utilizando banco de dados relacional.

        </p>

        <div className="flex justify-center gap-4">

          <Link
            href="/consultas/1"
            className="rounded-xl bg-primary px-8 py-4 font-semibold text-white"
          >
            Entrar no Sistema
          </Link>

          <a
            href="#funcionalidades"
            className="rounded-xl border border-border px-8 py-4"
          >
            Conhecer Projeto
          </a>

        </div>

      </div>

    </section>
  );
}