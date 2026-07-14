import { Pool } from "pg"

// Pool único compartilhado por toda a aplicação.
// Usa a variável DATABASE_URL provisionada pela integração Neon.
declare global {
  // eslint-disable-next-line no-var
  var _pgPool: Pool | undefined
}

export const pool =
  global._pgPool ??
  new Pool({
    connectionString: process.env.DATABASE_URL,
  })

if (process.env.NODE_ENV !== "production") {
  global._pgPool = pool
}

function formatDbError(error: unknown): Error {
  if (error instanceof Error) {
    const code = "code" in error ? String(error.code) : ""
    if (code === "ECONNREFUSED") {
      return new Error(
        "Não foi possível conectar ao PostgreSQL. Verifique se o banco está rodando e se a DATABASE_URL em .env.local está correta.",
      )
    }
    if (error.message && !error.message.startsWith("AggregateError")) {
      return error
    }
  }

  return new Error(
    "Erro ao consultar o banco de dados. Verifique a DATABASE_URL e a conexão com o PostgreSQL.",
  )
}

// Helper de consulta tipado.
export async function query<T = Record<string, unknown>>(
  text: string,
  params?: unknown[],
): Promise<T[]> {
  if (!process.env.DATABASE_URL?.trim()) {
    throw new Error(
      "DATABASE_URL não configurada. Crie o arquivo .env.local na raiz do projeto com a URL do PostgreSQL.",
    )
  }

  try {
    const result = await pool.query(text, params)
    return result.rows as T[]
  } catch (error) {
    throw formatDbError(error)
  }
}
