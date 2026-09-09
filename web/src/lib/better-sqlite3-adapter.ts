import * as Database from 'better-sqlite3';
import type { PreparedStatement, Queryable } from './types';

class BetterSqliteStatement implements PreparedStatement {
  private stmt: Database.Statement;
  private values: unknown[] = [];

  constructor(stmt: Database.Statement) {
    this.stmt = stmt;
  }

  bind(...values: unknown[]): this {
    this.values = values;
    return this;
  }

  async first<T = unknown>(): Promise<T | null> {
    return this.stmt.get(...this.values) as T | null;
  }

  async all<T = unknown>(): Promise<{ results?: T[] }> {
    return { results: this.stmt.all(...this.values) as T[] };
  }

  async run(): Promise<{ results?: unknown[] }> {
    return { results: [this.stmt.run(...this.values)] };
  }
}

export class BetterSqliteQueryable implements Queryable {
  private db: Database.Database;

  constructor(db: Database.Database) {
    this.db = db;
  }

  prepare(query: string): PreparedStatement {
    const stmt = this.db.prepare(query);
    return new BetterSqliteStatement(stmt);
  }
}
