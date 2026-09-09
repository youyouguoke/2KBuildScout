import type { APIRoute } from 'astro';
import { success, error } from '@/lib/response';
import { getCardByCode, getCardPriorities, getEvidenceForCard, serializeCard } from '@/lib/planner';
import { getVersionId } from '@/lib/planner';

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
  const priorities = await getCardPriorities(env.DB, card.id);
  const evidence = await getEvidenceForCard(env.DB, card.id);
  const data = serializeCard(card);
  return success({
    ...data,
    priorities: priorities.map((p) => p.code),
    evidence_count: evidence.length,
  });
};
