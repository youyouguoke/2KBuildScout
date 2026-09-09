import type { APIRoute } from 'astro';
import { success, error } from '@/lib/response';

export const prerender = false;

export const GET: APIRoute = async ({ locals }) => {
  const env = locals.runtime?.env ?? (locals as any).env;
  if (!env?.DB) {
    return error('INTERNAL_ERROR', 'Database not configured', 500);
  }
  const rows = await env.DB.prepare(
    `SELECT version_code, display_name, status, is_current
     FROM game_versions
     ORDER BY version_code DESC`
  ).all<{ version_code: string; display_name: string; status: string; is_current: number }>();

  return success({
    versions: (rows.results ?? []).map((v) => ({
      version: v.version_code.toUpperCase(),
      display_name: v.display_name,
      status: v.status,
      is_current: !!v.is_current,
    })),
  });
};
