import type { APIRoute } from 'astro';
import { success, error } from '@/lib/response';
import { getVersionId } from '@/lib/planner';

export const prerender = false;

const VALID_EVENTS = [
  'planner_start',
  'planner_question_answered',
  'planner_completed',
  'recommendation_viewed',
  'evidence_opened',
  'next_step_clicked',
  'planner_restarted',
  'page_view',
  'closest_direction_viewed',
  'closest_direction_action',
  'no_match_viewed',
  'no_match_action',
];

export const POST: APIRoute = async ({ request, locals }) => {
  const env = locals.runtime?.env ?? (locals as any).env;
  if (!env?.DB) {
    return success({ received: false });
  }
  let body: Record<string, unknown>;
  try {
    body = await request.json();
  } catch {
    return success({ received: false });
  }

  const eventName = String(body.event_name ?? '');
  if (!VALID_EVENTS.includes(eventName)) {
    return success({ received: false });
  }

  const sessionId = String(body.session_id ?? 'anonymous');
  const gameVersion = String(body.game_version ?? '');
  const pagePath = String(body.page_path ?? '');
  const cardId = Number(body.card_id) || null;
  const propertiesJson = JSON.stringify(body.properties ?? {});

  let versionId: number | null = null;
  if (gameVersion) {
    versionId = await getVersionId(env.DB, gameVersion);
  }

  try {
    await env.DB.prepare(
      `INSERT INTO analytics_events (session_id, event_name, game_version_id, page_path, card_id, properties_json)
       VALUES (?, ?, ?, ?, ?, ?)`
    ).bind(sessionId, eventName, versionId, pagePath, cardId, propertiesJson).run();
  } catch (e) {
    // analytics best effort
  }

  return success({ received: true });
};
