import type { APIRoute } from 'astro';
import { success, error } from '@/lib/response';
import { getVersionId, PLANNER_PRESETS } from '@/lib/planner';

export const prerender = false;

export const GET: APIRoute = async ({ params, locals }) => {
  const env = locals.runtime?.env ?? (locals as any).env;
  if (!env?.DB) {
    return error('INTERNAL_ERROR', 'Database not configured', 500);
  }
  const version = (params.version ?? '').toLowerCase();
  const versionId = await getVersionId(env.DB, version);
  if (!versionId) {
    return error('VERSION_NOT_FOUND', 'Game version not found', 404);
  }

  // Presets are the explicit deep-link contract for build pages: each entry
  // can be opened on the planner page as deep_link, or posted to
  // /planner/recommend with `preset: <id>`.
  return success({
    game_version: version.toUpperCase(),
    presets: Object.values(PLANNER_PRESETS).map((preset) => {
      const position = preset.position.toUpperCase();
      const mode = preset.mode.charAt(0).toUpperCase() + preset.mode.slice(1);
      const priorities = [...preset.priorities];
      return {
        id: preset.id,
        label: preset.label,
        description: preset.description,
        position,
        mode,
        priorities,
        deep_link: `/nba-2k27/planner?preset=${preset.id}&position=${position}&mode=${mode}&priorities=${priorities.join(',')}`,
      };
    }),
    questions: [
      {
        id: 'position',
        title: 'What position do you expect to play?',
        required: true,
        options: [
          { value: 'PG', label: 'Point Guard' },
          { value: 'SG', label: 'Shooting Guard' },
          { value: 'SF', label: 'Small Forward' },
          { value: 'PF', label: 'Power Forward' },
          { value: 'C', label: 'Center' },
          { value: 'not_sure', label: 'Not sure' },
        ],
      },
      {
        id: 'mode',
        title: 'Where will you play most?',
        required: true,
        options: [
          { value: 'Rec', label: 'Rec' },
          { value: 'Park', label: 'Park' },
          { value: 'Pro-Am', label: 'Pro-Am' },
          { value: 'not_sure', label: 'Not sure' },
        ],
      },
      {
        id: 'priority',
        title: 'What matters most?',
        required: true,
        multi_select: true,
        min_select: 1,
        max_select: 2,
        options: [
          { value: 'shooting', label: 'Shooting' },
          { value: 'playmaking', label: 'Playmaking' },
          { value: 'ball_handling', label: 'Ball Handling' },
          { value: 'defense', label: 'Defense' },
          { value: 'rebounding', label: 'Rebounding' },
          { value: 'finishing', label: 'Finishing' },
        ],
      },
    ],
  });
};
