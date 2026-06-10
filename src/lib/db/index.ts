import { invoke } from "@tauri-apps/api/core";

interface SqlResult {
  rows: unknown[][];
}

export async function executeSql(
  sql: string,
  params: unknown[] = [],
  method: "run" | "all" | "get" = "all",
): Promise<SqlResult> {
  return invoke<SqlResult>("execute_sql", {
    sql,
    params: params.map((p) => (p === undefined ? null : p)),
    method,
  });
}
