// One shared connection pool per server process.
import postgres from "postgres";

const g = globalThis as unknown as { sql?: postgres.Sql };

export function db() {
  if (!process.env.DATABASE_URL) throw new Error("DATABASE_URL is missing");
  return (g.sql ??= postgres(process.env.DATABASE_URL, { max: 5, idle_timeout: 20 }));
}
