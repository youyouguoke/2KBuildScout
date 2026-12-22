import type { APIRoute } from 'astro';
import { success, error } from '@/lib/response';
import {
  getVersionId,
  recommend,
  resolvePreset,
  PLANNER_PRESETS,
} from '@/lib/planner';

export const prerender = false;

const VALID_POSITIONS = ['pg', 'sg', 'sf', 'pf', 'c', 'not_sure'];
const VALID_MODES = ['rec', 'park', 'pro-am', 'mycareer', 'not_sure'];
const VALID_PRIORITIES = [
  'shooting',
  'playmaking',
  'ball_handling',
  'defense',
  'rebounding',
  'finishing',
];

export const POST: APIRoute = async ({ params, request, locals }) => {
  const env = locals.runtime?.env ?? (locals as any).env;
  if (!env?.DB) {
    return error('INTERNAL_ERROR', 'Database not configured', 500);
  }
  const version = (params.version ?? '').toLowerCase();
  const versionId = await getVersionId(env.DB, version);
  if (!versionId) {
    return error('VERSION_NOT_FOUND', 'Game version not found', 404);
  }

  let body: Record<string, unknown>;
  try {
    body = await request.json();
  } catch {
    return error('INVALID_REQUEST', 'Invalid JSON body', 400);
  }

  // Preset contract: `preset` names a runnable direction (see PLANNER_PRESETS
  // in web/src/lib/planner.ts). Explicit position/mode/priorities fields
  // override the preset, so it behaves as a default rather than a lock-in.
  const preset = body.preset ? resolvePreset(String(body.preset)) : null;
  if (body.preset && !preset) {
    return error(
      'INVALID_PRESET',
      `Unknown preset: ${String(body.preset)}. Valid presets: ${Object.keys(PLANNER_PRESETS).join(', ')}`,
      400
    );
  }

  const position = String(body.position ?? preset?.position ?? '').toLowerCase();
  const mode = String(body.mode ?? preset?.mode ?? '').toLowerCase();
  const rawPriorities =
    Array.isArray(body.priorities) && body.priorities.length > 0
      ? body.priorities
      : preset?.priorities;
  const priorities = (rawPriorities ?? []).map((p: unknown) =>
    String(p).toLowerCase()
  );

  if (!VALID_POSITIONS.includes(position)) {
    return error('INVALID_POSITION', 'Invalid position value', 400);
  }
  if (!VALID_MODES.includes(mode)) {
    return error('INVALID_MODE', 'Invalid mode value', 400);
  }
  if (priorities.length === 0 || priorities.length > 3) {
    return error('INVALID_PRIORITY', 'Choose 1-3 priorities', 400);
  }
  const invalidPriority = priorities.find((p) => !VALID_PRIORITIES.includes(p));
  if (invalidPriority) {
    return error(
      'INVALID_PRIORITY',
      `Invalid priority: ${invalidPriority}`,
      400
    );
  }

  const result = await recommend(env.DB, versionId, {
    position,
    mode,
    priorities,
  });
  return success(preset ? { ...result, preset: preset.id } : result);
};
