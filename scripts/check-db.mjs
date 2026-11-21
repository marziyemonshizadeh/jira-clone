import nextEnv from "@next/env";
import pg from "pg";

nextEnv.loadEnvConfig(process.cwd());

for (const key of ["DATABASE_URL", "DATABASE_URL_UNPOOLED"]) {
  const connectionString = process.env[key];
  if (!connectionString) {
    console.log(`${key}: missing`);
    process.exitCode = 1;
    continue;
  }
  const client = new pg.Client({ connectionString, connectionTimeoutMillis: 15_000 });
  try {
    await client.connect();
    await client.query("SELECT 1");
    const { rows } = await client.query(
      "SELECT tablename FROM pg_tables WHERE schemaname = $1 AND tablename = ANY($2::text[]) ORDER BY tablename",
      ["public", ["User", "Account", "Board", "Column", "JobApplication", "RateLimit"]],
    );
    console.log(JSON.stringify({ variable: key, connected: true, tables: rows.map((row) => row.tablename) }));
  } catch (error) {
    console.log(JSON.stringify({ variable: key, connected: false, errorCode: error.code ?? "CONNECTION_FAILED" }));
    process.exitCode = 1;
  } finally {
    await client.end().catch(() => {});
  }
}
