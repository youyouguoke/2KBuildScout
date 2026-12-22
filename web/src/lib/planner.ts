import type { Queryable } from './types';

export interface RecommendationInput {
  game_version: string;
  position: string;
  mode: string;
  priorities: string[];
  preset?: string;
}

export type MatchType = 'EXACT' | 'PARTIAL' | 'RELATED' | 'NONE';

export type ResultType =
  | 'EXACT_RECOMMENDATION'
  | 'CLOSEST_DIRECTION'
  | 'NO_MATCH'
  | 'RESELECT_POSITION'
  | 'EVIDENCE_WARNING';

export interface ResearchCardRow {
  id: number;
  card_code: string;
  direction: string;
  position: string;
  mode: string;
  who_is_it_for: string;
  strengths_json: string;
  trade_offs_json: string;
  verification_status: string;
  confidence: string;
  is_recommendable: number;
  display_priority: number;
  notes: string | null;
  last_verified_at: string | null;
}

export interface PlannerRuleRow {
  id: number;
  direction_card_id: number;
  priority_values_json: string;
  rule_priority: number;
  exact_enabled: number;
  partial_enabled: number;
  related_enabled: number;
}

export interface RankedCandidate {
  card: ResearchCardRow;
  rule: PlannerRuleRow | null;
  match_type: MatchType;
  position_match: boolean;
  mode_match: boolean;
  priority_coverage: number;
  priority_exactness: number;
  evidence_quality: number;
  confidence_score: number;
  display_priority: number;
  matched_priorities: string[];
  additional_priorities: string[];
}

export async function getVersionId(db: Queryable, version: string) {
  const row = await db
    .prepare('SELECT id FROM game_versions WHERE LOWER(version_code) = LOWER(?)')
    .bind(version)
    .first<{ id: number }>();
  return row?.id ?? null;
}

const CONFIDENCE_ORDER: Record<string, number> = {
  high: 3,
  medium: 2,
  low: 1,
};

const VERIFICATION_ORDER: Record<string, number> = {
  verified: 3,
  pending: 2,
  unverified: 0,
  conflicted: 0,
};

function arraysEqual(a: string[], b: string[]) {
  if (a.length !== b.length) return false;
  for (let i = 0; i < a.length; i++) {
    if (a[i] !== b[i]) return false;
  }
  return true;
}

function isStrictSubset(user: string[], rule: string[]) {
  if (user.length === 0 || user.length >= rule.length) return false;
  return user.every((p) => rule.includes(p));
}

function classifyPriorities(
  userPriorities: string[],
  rulePriorities: string[]
): {
  match_type: MatchType;
  priority_coverage: number;
  priority_exactness: number;
  matched: string[];
  additional: string[];
} {
  const matched = userPriorities.filter((p) => rulePriorities.includes(p));
  const additional = rulePriorities.filter((p) => !userPriorities.includes(p));

  if (arraysEqual(userPriorities, rulePriorities)) {
    return {
      match_type: 'EXACT',
      priority_coverage: 1,
      priority_exactness: 1,
      matched,
      additional,
    };
  }

  if (isStrictSubset(userPriorities, rulePriorities)) {
    return {
      match_type: 'PARTIAL',
      priority_coverage: matched.length / userPriorities.length,
      priority_exactness: matched.length / Math.max(userPriorities.length, rulePriorities.length),
      matched,
      additional,
    };
  }

  // Related: some overlap or same position+mode but priorities do not form exact/partial
  return {
    match_type: matched.length > 0 ? 'RELATED' : 'RELATED',
    priority_coverage:
      userPriorities.length > 0 ? matched.length / userPriorities.length : 0,
    priority_exactness:
      Math.max(userPriorities.length, rulePriorities.length) > 0
        ? matched.length / Math.max(userPriorities.length, rulePriorities.length)
        : 0,
    matched,
    additional,
  };
}

/** Preset id and query contract the build page can deep-link. */
export const STRETCH_DEFENDER_PRESET_ID = 'stretch-defender';

export interface PlannerPreset {
  id: string;
  direction: string;
  position: string;
  mode: string;
  priorities: string[];
  query: {
    preset: string;
    position: string;
    mode: string;
    priorities: string;
  };
  queryString: string;
  deepLink: string;
  buildPath: string;
}

export const PLANNER_PRESETS: Record<string, PlannerPreset> = {
  'stretch-defender': {
    id: STRETCH_DEFENDER_PRESET_ID,
    direction: 'Stretch Defender',
    position: 'pf',
    mode: 'rec',
    priorities: ['shooting', 'defense'],
    query: {
      preset: STRETCH_DEFENDER_PRESET_ID,
      position: 'PF',
      mode: 'Rec',
      priorities: 'shooting,defense',
    },
    queryString:
      'preset=stretch-defender&position=PF&mode=Rec&priorities=shooting,defense',
    deepLink:
      '/nba-2k27/planner?preset=stretch-defender&position=PF&mode=Rec&priorities=shooting,defense',
    buildPath: '/nba-2k27/builds/stretch-defender',
  },
};

export function getPlannerPreset(id: string | undefined | null): PlannerPreset | null {
  if (id == null || String(id).trim() === '') return null;
  const key = String(id).toLowerCase().trim().replace(/[\s_]+/g, '-');
  if (key === 'stretchdefender') return PLANNER_PRESETS[STRETCH_DEFENDER_PRESET_ID];
  return PLANNER_PRESETS[key] ?? null;
}

export function listPlannerPresets(): PlannerPreset[] {
  return Object.values(PLANNER_PRESETS);
}

const STRETCH_DEFENDER_WHY =
  'A stretch defender is the stretch-four direction: a power forward who spaces the floor and still guards in Rec. Existing PF evidence treats a stretch direction as separate from a rebounding, rim-protection big.';

const STRETCH_DEFENDER_GIVE_UP =
  'You give up a pure interior big and a pure shooter, because shooting and defense have to share the build. Attribute ratings and badge counts for this direction stay unverified.';

function stretchDefenderTradeoff(preset: PlannerPreset) {
  return {
    result_type: 'CLOSEST_DIRECTION' as ResultType,
    match_type: 'RELATED' as MatchType,
    preset_id: preset.id,
    query: preset.query,
    query_string: preset.queryString,
    deep_link: preset.deepLink,
    build_path: preset.buildPath,
    fallback_used: false,
    confidence: 'low',
    confidence_label: 'Low confidence',
    verification_status: 'unverified',
    tradeoff: {
      direction: preset.direction,
      also_called: 'stretch four',
      position: preset.query.position,
      mode: preset.query.mode,
      priorities: preset.priorities,
      why: STRETCH_DEFENDER_WHY,
      give_up: STRETCH_DEFENDER_GIVE_UP,
      confidence: 'low',
      confidence_label: 'Low confidence',
      verification_status: 'unverified',
    },
    card: {
      id: 0,
      code: 'PRESET-STRETCH-DEFENDER',
      direction: preset.direction,
      position: preset.query.position,
      mode: preset.query.mode,
      who_is_it_for:
        'For Rec power forwards who want a stretch four that still guards: a stretch defender direction, not a verified attribute template.',
      strengths: [
        'Spaces the floor from the power forward spot in Rec',
        'Keeps a defensive job, which is the stretch-defender ask rather than a shoot-only stretch four',
      ],
      trade_offs: [
        'Shooting investment comes out of defense, rebounding, finishing, or physical tools',
        'Not the researched Defensive Big, which stays a rebounding and rim-protection direction',
        'Attribute ratings and badge counts for this direction stay unverified',
      ],
      verification_status: 'unverified',
      confidence: 'low',
      is_recommendable: true,
      display_priority: 4,
      last_verified_at: null,
    },
    copy: {
      title: 'Closest Direction',
      body:
        'Stretch Defender is the stretch-four direction: a power forward who spaces the floor and still guards in Rec. You give up a pure interior big and a pure shooter, because shooting and defense have to share the build. Low confidence: attribute ratings and badge counts stay unverified.',
      status: 'draft' as const,
    },
  };
}

function matchStretchDefenderPreset(
  input: Partial<Omit<RecommendationInput, 'game_version'>>
) {
  const preset = PLANNER_PRESETS[STRETCH_DEFENDER_PRESET_ID];
  if (getPlannerPreset(input.preset)?.id === preset.id) {
    return stretchDefenderTradeoff(preset);
  }

  const position = (input.position ?? '').toLowerCase();
  const mode = (input.mode ?? '').toLowerCase();
  const priorities = (input.priorities ?? []).map((p) => String(p).toLowerCase()).sort();
  const contract = preset.priorities.map((p) => p.toLowerCase()).sort();
  if (position === preset.position && mode === preset.mode && arraysEqual(priorities, contract)) {
    return stretchDefenderTradeoff(preset);
  }
  return null;
}

export async function recommend(
  db: Queryable,
  versionId: number,
  input: Omit<RecommendationInput, 'game_version'>
) {
  const stretchTradeoff = matchStretchDefenderPreset(input);
  if (stretchTradeoff) return stretchTradeoff;

  const position = input.position.toLowerCase();
  const modeRaw = input.mode.toLowerCase();
  const priorities = input.priorities.map((p) => p.toLowerCase()).sort();

  // Position not sure
  if (position === 'not_sure') {
    return {
      result_type: 'RESELECT_POSITION' as ResultType,
      match_type: 'NONE' as MatchType,
      message: 'Pick the position you expect to play most often.',
      target_step: 'position',
    };
  }

  let mode = modeRaw;
  let fallback_used = false;
  let fallback_reason: string | undefined;

  // Mode not sure -> default to Rec
  if (mode === 'not_sure') {
    mode = 'rec';
    fallback_used = true;
    fallback_reason = 'mode_not_sure_defaulted_to_rec';
  }

  const priorityDisplays = await getPriorityDisplayNames(db);
  const candidates = await generateCandidates(db, versionId, {
    position,
    mode,
    priorities,
  });

  // Evidence gate: conflicted exact -> warning immediately
  const conflictedExact = candidates.find(
    (c) => c.match_type === 'EXACT' && c.card.verification_status === 'conflicted'
  );
  if (conflictedExact) {
    return {
      result_type: 'EVIDENCE_WARNING' as ResultType,
      match_type: 'EXACT' as MatchType,
      verification_status: 'conflicted',
      fallback_used,
      fallback_reason,
      card: serializeCard(conflictedExact.card),
      next_action: 'see_evidence',
    };
  }

  // Filter allowed candidates through evidence gate
  const allowed = candidates.filter((c) => isAllowedByEvidenceGate(c.card));

  if (allowed.length === 0) {
    return {
      result_type: 'NO_MATCH' as ResultType,
      match_type: 'NONE' as MatchType,
      message: "We don't have an exact match for this combination yet.",
      fallback_used,
      fallback_reason,
      alternatives: [],
    };
  }

  // Rank with deterministic tie-breaker
  const ranked = allowed.slice().sort(compareCandidates);
  const top = ranked[0];

  if (top.match_type === 'EXACT') {
    return {
      result_type: 'EXACT_RECOMMENDATION' as ResultType,
      match_type: 'EXACT' as MatchType,
      fallback_used,
      fallback_reason,
      card: serializeCard(top.card),
    };
  }

  // PARTIAL or RELATED -> Closest Direction
  const copy = generateClosestCopy(top, priorityDisplays);
  return {
    result_type: 'CLOSEST_DIRECTION' as ResultType,
    match_type: top.match_type,
    fallback_used,
    fallback_reason,
    card: serializeCard(top.card),
    copy,
  };
}

function isAllowedByEvidenceGate(card: ResearchCardRow): boolean {
  const status = card.verification_status;
  if (status === 'unverified') return false;
  if (status === 'conflicted') return false;
  if (status === 'pending' && !card.is_recommendable) return false;
  return true;
}

async function generateCandidates(
  db: Queryable,
  versionId: number,
  ctx: { position: string; mode: string; priorities: string[] }
) {
  const rules = await db
    .prepare(
      `SELECT id, direction_card_id, position, mode, priority_values_json,
              rule_priority, exact_enabled, partial_enabled, related_enabled
       FROM planner_rules
       WHERE game_version_id = ? AND rule_status = 'active'`
    )
    .bind(versionId)
    .all<{
      id: number;
      direction_card_id: number;
      position: string;
      mode: string;
      priority_values_json: string;
      rule_priority: number;
      exact_enabled: number;
      partial_enabled: number;
      related_enabled: number;
    }>();

  if ((rules.results ?? []).length === 0) return [];

  const cardIds = rules.results.map((r) => r.direction_card_id);
  const placeholders = cardIds.map(() => '?').join(',');
  const cards = await db
    .prepare(
      `SELECT * FROM research_cards
       WHERE game_version_id = ? AND id IN (${placeholders})`
    )
    .bind(versionId, ...cardIds)
    .all<ResearchCardRow>();

  const cardById = new Map<number, ResearchCardRow>();
  for (const card of cards.results ?? []) {
    cardById.set(card.id, card);
  }

  const candidates: RankedCandidate[] = [];

  for (const rule of rules.results ?? []) {
    const card = cardById.get(rule.direction_card_id);
    if (!card) continue;

    const rulePosition = rule.position.toLowerCase();
    const ruleMode = rule.mode.toLowerCase();
    const rulePriorities = JSON.parse(rule.priority_values_json)
      .map((p: string) => String(p).toLowerCase())
      .sort();

    const position_match = rulePosition === ctx.position;
    const mode_match = ruleMode === ctx.mode;

    if (!position_match || !mode_match) continue;

    const priorityClassification = classifyPriorities(ctx.priorities, rulePriorities);
    const match_type = priorityClassification.match_type;

    // Respect rule match-mode flags
    if (match_type === 'EXACT' && !rule.exact_enabled) continue;
    if (match_type === 'PARTIAL' && !rule.partial_enabled) continue;
    if (match_type === 'RELATED' && !rule.related_enabled) continue;

    candidates.push({
      card,
      rule: {
        id: rule.id,
        direction_card_id: rule.direction_card_id,
        priority_values_json: rule.priority_values_json,
        rule_priority: rule.rule_priority,
        exact_enabled: rule.exact_enabled,
        partial_enabled: rule.partial_enabled,
        related_enabled: rule.related_enabled,
      },
      match_type,
      position_match,
      mode_match,
      priority_coverage: priorityClassification.priority_coverage,
      priority_exactness: priorityClassification.priority_exactness,
      evidence_quality: VERIFICATION_ORDER[card.verification_status] ?? 0,
      confidence_score: CONFIDENCE_ORDER[card.confidence] ?? 0,
      display_priority: card.display_priority,
      matched_priorities: priorityClassification.matched,
      additional_priorities: priorityClassification.additional,
    });
  }

  return candidates;
}

function compareCandidates(a: RankedCandidate, b: RankedCandidate): number {
  const typeScore = (m: MatchType) =>
    m === 'EXACT' ? 3 : m === 'PARTIAL' ? 2 : m === 'RELATED' ? 1 : 0;

  const tuples = [
    typeScore(b.match_type) - typeScore(a.match_type),
    Number(b.position_match) - Number(a.position_match),
    Number(b.mode_match) - Number(a.mode_match),
    b.priority_coverage - a.priority_coverage,
    b.priority_exactness - a.priority_exactness,
    b.evidence_quality - a.evidence_quality,
    b.confidence_score - a.confidence_score,
    a.display_priority - b.display_priority,
    a.card.card_code.localeCompare(b.card.card_code),
  ];

  for (const diff of tuples) {
    if (diff !== 0) return diff;
  }
  return 0;
}

async function getPriorityDisplayNames(
  db: Queryable
): Promise<Record<string, string>> {
  const rows = await db
    .prepare('SELECT code, display_name FROM priority_types')
    .all<{ code: string; display_name: string }>();

  const map: Record<string, string> = {};
  for (const row of rows.results ?? []) {
    map[row.code.toLowerCase()] = row.display_name;
  }
  return map;
}

function generateClosestCopy(
  candidate: RankedCandidate,
  displays: Record<string, string>
): {
  title: string;
  body: string;
  status: 'approved' | 'reviewed' | 'draft';
} {
  const matchedNames = candidate.matched_priorities.map(
    (p) => displays[p] ?? capitalize(p)
  );
  const additionalNames = candidate.additional_priorities.map(
    (p) => displays[p] ?? capitalize(p)
  );

  const title = 'Closest Direction';
  const base =
    "This isn't an exact match for your selections, but it's the closest researched direction we currently support.";
  let detail = '';

  if (candidate.match_type === 'PARTIAL' && matchedNames.length > 0) {
    const matched = joinWithAnd(matchedNames);
    if (additionalNames.length > 0) {
      const additional = joinWithAnd(additionalNames);
      detail = ` You prioritized ${matched}. This direction also puts emphasis on ${additional}, so it may be worth exploring if that matters to you.`;
    } else {
      detail = ` You prioritized ${matched}.`;
    }
  }

  return { title, body: base + detail, status: 'approved' };
}

function capitalize(str: string) {
  return str
    .split('_')
    .map((w) => w.charAt(0).toUpperCase() + w.slice(1))
    .join(' ');
}

function joinWithAnd(items: string[]) {
  if (items.length === 1) return items[0];
  if (items.length === 2) return `${items[0]} and ${items[1]}`;
  return `${items.slice(0, -1).join(', ')} and ${items[items.length - 1]}`;
}

export async function findAdjacentDirections(
  db: Queryable,
  versionId: number,
  _ctx: { position: string; mode: string; priorities: string[] }
) {
  const cards = await db
    .prepare(
      `SELECT * FROM research_cards
       WHERE game_version_id = ? AND is_recommendable = 1
       ORDER BY
         CASE WHEN LOWER(position) = LOWER(?) THEN 0 ELSE 1 END,
         CASE WHEN LOWER(mode) = LOWER(?) THEN 0 ELSE 1 END,
         display_priority ASC,
         card_code ASC`
    )
    .bind(versionId, _ctx.position ?? '', _ctx.mode ?? '')
    .all<ResearchCardRow>();

  const result = [];
  for (const card of cards.results ?? []) {
    const priorities = await getCardPriorities(db, card.id);
    result.push({
      id: card.id,
      code: card.card_code,
      direction: card.direction,
      position: card.position.toUpperCase(),
      mode: card.mode.charAt(0).toUpperCase() + card.mode.slice(1),
      who_is_it_for: card.who_is_it_for,
      confidence: card.confidence,
      priority_one: priorities[0]?.display_name ?? '',
      priority_one_code: priorities[0]?.code ?? '',
    });
  }
  return result;
}

export function serializeCard(card: ResearchCardRow) {
  return {
    id: card.id,
    code: card.card_code,
    direction: card.direction,
    position: card.position.toUpperCase(),
    mode: card.mode.charAt(0).toUpperCase() + card.mode.slice(1),
    who_is_it_for: card.who_is_it_for,
    strengths: JSON.parse(card.strengths_json),
    trade_offs: JSON.parse(card.trade_offs_json),
    verification_status: card.verification_status,
    confidence: card.confidence,
    is_recommendable: !!card.is_recommendable,
    display_priority: card.display_priority,
    last_verified_at: card.last_verified_at,
  };
}

export function slugifyDirection(direction: string) {
  return direction
    .toLowerCase()
    .replace(/[^a-z0-9]+/g, '-')
    .replace(/^-|-$/g, '');
}

export async function getCardBySlug(
  db: Queryable,
  versionId: number,
  slug: string
) {
  const cards = await db
    .prepare(`SELECT * FROM research_cards WHERE game_version_id = ?`)
    .bind(versionId)
    .all<ResearchCardRow>();
  return (
    (cards.results ?? []).find(
      (c) => slugifyDirection(c.direction) === slug
    ) ?? null
  );
}

export async function getCardByCode(
  db: Queryable,
  versionId: number,
  code: string
) {
  return db
    .prepare(
      `SELECT * FROM research_cards WHERE card_code = ? AND game_version_id = ?`
    )
    .bind(code, versionId)
    .first<ResearchCardRow>();
}

export async function getCardPriorities(db: Queryable, cardId: number) {
  const rows = await db
    .prepare(
      `SELECT pt.code, pt.display_name
       FROM research_card_priorities rcp
       JOIN priority_types pt ON pt.id = rcp.priority_id
       WHERE rcp.card_id = ?
       ORDER BY rcp.priority_rank ASC`
    )
    .bind(cardId)
    .all<{ code: string; display_name: string }>();
  return rows.results ?? [];
}

export async function getEvidenceForCard(db: Queryable, cardId: number) {
  const rows = await db
    .prepare(
      `SELECT evidence_type, title, source_name, source_url, evidence_summary,
              evidence_strength, is_independent, captured_at, source_ref, published_at
       FROM research_evidence
       WHERE card_id = ?
       ORDER BY CASE evidence_type WHEN 'official' THEN 0 ELSE 1 END,
         evidence_strength DESC, captured_at DESC`
    )
    .bind(cardId)
    .all<{
      evidence_type: string;
      title: string | null;
      source_name: string | null;
      source_url: string;
      evidence_summary: string | null;
      evidence_strength: string;
      is_independent: number;
      captured_at: string | null;
      source_ref: string | null;
      published_at: string | null;
    }>();
  return rows.results ?? [];
}

export interface CardInsightRow {
  id: number;
  claim: string;
  interpretation: string;
  confidence: string;
  evidence_refs: string | null;
  sort_order: number;
}

export async function getInsightsForCard(
  db: Queryable,
  cardId: number
): Promise<CardInsightRow[]> {
  const rows = await db
    .prepare(
      `SELECT id, claim, interpretation, confidence, evidence_refs, sort_order
       FROM card_insights
       WHERE card_id = ?
       ORDER BY sort_order ASC`
    )
    .bind(cardId)
    .all<CardInsightRow>();
  return rows.results ?? [];
}
