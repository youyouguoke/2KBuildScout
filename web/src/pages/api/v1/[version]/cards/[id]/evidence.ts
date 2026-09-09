import type { APIRoute } from 'astro';
import { success, error } from '@/lib/response';
import { getCardByCode, getEvidenceForCard, getVersionId } from '@/lib/planner';

export const prerender = false;

export const GET: APIRoute = async ({ params, locals }) => {
  const env = locals.runtime?.env ?? (locals as any).env;
  if (!env?.DB) {
    return error('INTERNAL_ERROR', 'Database not configured', 500);
  }
  const version = (params.version ?? '').toLowerCase();
  const code = params.id ?? '';
  const versionId = await getVersionId(env.DB, version);
  if (!versionId) {
    return error('VERSION_NOT_FOUND', 'Game version not found', 404);
  }
  const card = await getCardByCode(env.DB, versionId, code);
  if (!card) {
    return error('CARD_NOT_FOUND', 'Research card not found', 404);
  }
  const evidence = await getEvidenceForCard(env.DB, card.id);
  return success({
    card_code: card.card_code,
    evidence: evidence.map((e) => ({
      type: e.evidence_type,
      title: e.title,
      source_name: e.source_name,
      url: e.source_url,
      summary: e.evidence_summary,
      strength: e.evidence_strength,
      is_independent: !!e.is_independent,
      captured_at: e.captured_at,
    })),
  });
};
