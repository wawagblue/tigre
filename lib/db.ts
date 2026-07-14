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

// Helper de consulta tipado.
export async function query<T = Record<string, unknown>>(
  text: string,
  params?: unknown[],
): Promise<T[]> {
  const result = await pool.query(text, params)
  return result.rows as T[]
}
