import type { D1Database } from '@cloudflare/workers-types';

export interface Env {
  DB: D1Database;
}

export function getDb(env: Env) {
  return env.DB;
}
