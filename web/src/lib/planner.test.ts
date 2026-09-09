import { describe, it, expect, beforeAll } from 'vitest';
import Database from 'better-sqlite3';
import { BetterSqliteQueryable } from './better-sqlite3-adapter';
import {
  getVersionId,
  recommend,
  getCardByCode,
  getCardPriorities,
  getEvidenceForCard,
} from './planner';
import * as fs from 'node:fs';
import * as path from 'node:path';

async function createTestDb() {
  const db = new Database(':memory:');
  const schemaSql = fs.readFileSync(
    path.resolve(process.cwd(), '../db/schema.sql'),
    'utf-8'
  );
  const seedSql = fs.readFileSync(
    path.resolve(process.cwd(), '../db/seed.sql'),
    'utf-8'
  );
  db.exec(schemaSql);
  db.exec(seedSql);
  return { raw: db, queryable: new BetterSqliteQueryable(db) };
}

let db: Awaited<ReturnType<typeof createTestDb>>;

beforeAll(async () => {
  db = await createTestDb();
});

describe('Planner Matching Engine V1.2', () => {
  it('returns version id for 2k27', async () => {
    const versionId = await getVersionId(db.queryable, '2k27');
    expect(versionId).toBe(2);
  });

  it('Case 1: PG + Rec + Shooting + Playmaking → EXACT_RECOMMENDATION', async () => {
    const result = await recommend(db.queryable, 2, {
      position: 'PG',
      mode: 'Rec',
      priorities: ['shooting', 'playmaking'],
    });

    expect(result.result_type).toBe('EXACT_RECOMMENDATION');
    expect(result.match_type).toBe('EXACT');
    if (result.result_type !== 'EXACT_RECOMMENDATION') return;
    expect(result.card.code).toBe('BD-027-001');
    expect(result.card.direction).toBe('Scoring Playmaker');
    expect(result.fallback_used).toBe(false);
  });

  it('Case 2: PG + Rec + Shooting → CLOSEST_DIRECTION (Partial)', async () => {
    const result = await recommend(db.queryable, 2, {
      position: 'PG',
      mode: 'Rec',
      priorities: ['shooting'],
    });

    expect(result.result_type).toBe('CLOSEST_DIRECTION');
    expect(result.match_type).toBe('PARTIAL');
    if (result.result_type !== 'CLOSEST_DIRECTION') return;
    expect(result.card.code).toBe('BD-027-001');
    expect(result.card.direction).toBe('Scoring Playmaker');
    expect(result.copy.title).toBe('Closest Direction');
    expect(result.copy.body).toMatch(/isn't an exact match/);
  });

  it('Case 3: PF + Park + Finishing → NO_MATCH', async () => {
    const result = await recommend(db.queryable, 2, {
      position: 'PF',
      mode: 'Park',
      priorities: ['finishing'],
    });

    expect(result.result_type).toBe('NO_MATCH');
    expect(result.match_type).toBe('NONE');
  });

  it('Case 4: Not sure → RESELECT_POSITION', async () => {
    const result = await recommend(db.queryable, 2, {
      position: 'not_sure',
      mode: 'Rec',
      priorities: ['shooting'],
    });

    expect(result.result_type).toBe('RESELECT_POSITION');
    expect(result.target_step).toBe('position');
  });

  it('Case 6: BD-005 unrecommendable cannot be EXACT_RECOMMENDATION', async () => {
    const result = await recommend(db.queryable, 2, {
      position: 'PF',
      mode: 'Rec',
      priorities: ['defense', 'rebounding'],
    });

    expect(result.result_type).not.toBe('EXACT_RECOMMENDATION');
  });

  it('SG + Park + Shooting + Ball Handling → EXACT_RECOMMENDATION', async () => {
    const result = await recommend(db.queryable, 2, {
      position: 'SG',
      mode: 'Park',
      priorities: ['shooting', 'ball_handling'],
    });

    expect(result.result_type).toBe('EXACT_RECOMMENDATION');
    if (result.result_type !== 'EXACT_RECOMMENDATION') return;
    expect(result.card.code).toBe('BD-027-002');
  });

  it('SF + Rec + Defense → CLOSEST_DIRECTION (Partial)', async () => {
    const result = await recommend(db.queryable, 2, {
      position: 'SF',
      mode: 'Rec',
      priorities: ['defense'],
    });

    expect(result.result_type).toBe('CLOSEST_DIRECTION');
    if (result.result_type !== 'CLOSEST_DIRECTION') return;
    expect(result.card.code).toBe('BD-027-003');
    expect(result.card.direction).toBe('Two-Way Wing');
  });

  it('Mode not sure defaults to Rec and matches Exact', async () => {
    const result = await recommend(db.queryable, 2, {
      position: 'PG',
      mode: 'not_sure',
      priorities: ['shooting', 'playmaking'],
    });

    expect(result.result_type).toBe('EXACT_RECOMMENDATION');
    expect(result.fallback_used).toBe(true);
    if (result.result_type !== 'EXACT_RECOMMENDATION') return;
    expect(result.card.code).toBe('BD-027-001');
  });

  it('Tie-breaker returns deterministic card by code', async () => {
    const resultA = await recommend(db.queryable, 2, {
      position: 'PG',
      mode: 'Rec',
      priorities: ['shooting'],
    });
    const resultB = await recommend(db.queryable, 2, {
      position: 'PG',
      mode: 'Rec',
      priorities: ['shooting'],
    });
    expect(resultA.card?.code).toBe(resultB.card?.code);
  });

  it('response does not expose match_score', async () => {
    const result = await recommend(db.queryable, 2, {
      position: 'PG',
      mode: 'Rec',
      priorities: ['shooting', 'playmaking'],
    });
    expect(JSON.stringify(result)).not.toMatch(/match_score/);
  });

  it('card lookup and priorities work', async () => {
    const card = await getCardByCode(db.queryable, 2, 'BD-027-003');
    expect(card).toBeTruthy();
    if (!card) return;

    const priorities = await getCardPriorities(db.queryable, card.id);
    expect(priorities.map((p) => p.code).sort()).toEqual(['defense', 'shooting']);

    const evidence = await getEvidenceForCard(db.queryable, card.id);
    expect(evidence.length).toBeGreaterThanOrEqual(2);
  });
});
