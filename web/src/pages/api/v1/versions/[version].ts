import type { APIRoute } from 'astro';
import { success, error } from '@/lib/response';

export const prerender = false;

export const GET: APIRoute = async ({ params, locals }) => {
  const env = locals.runtime?.env ?? (locals as any).env;
  if (!env?.DB) {
    return error('INTERNAL_ERROR', 'Database not configured', 500);
  }
  const version = params.version ?? '';
  const row = await env.DB.prepare(
    `SELECT version_code, display_name, status, is_current
     FROM game_versions
     WHERE LOWER(version_code) = LOWER(?)`
  ).bind(version).first<{ version_code: string; display_name: string; status: string; is_current: number }>();

  if (!row) {
    return error('VERSION_NOT_FOUND', 'Game version not found', 404);
  }

  return success({
    version: row.version_code.toUpperCase(),
    display_name: row.display_name,
    status: row.status,
    is_current: !!row.is_current,
  });
};
