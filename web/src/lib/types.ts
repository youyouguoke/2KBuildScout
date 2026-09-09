// Query abstraction layer so the planner can be tested with better-sqlite3.

export interface Queryable {
  prepare(query: string): PreparedStatement;
}

export interface PreparedStatement {
  bind(...values: unknown[]): this;
  first<T = unknown>(): Promise<T | null>;
  all<T = unknown>(): Promise<{ results?: T[] }>;
  run(): Promise<{ results?: unknown[] }>;
}
