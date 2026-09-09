-- 2KBuildScout V2.0 — Track A: Evidence Upgrade
-- Date: 2026-09-09
-- Changes:
--   1. card_insights table (minimal insights[] schema extension)
--   2. research_evidence.source_ref / published_at (verification checklist fields)
--   3. Official 2K evidence (newsroom, 2026-08-18) for the 4 recommendable directions
--   4. 12 direction insights (claim = official fact, interpretation = 2KBuildScout reading)

-- ---------------------------------------------------------------------------
-- 1. insights table
-- ---------------------------------------------------------------------------
CREATE TABLE IF NOT EXISTS card_insights (
  id INTEGER PRIMARY KEY AUTOINCREMENT,
  card_id INTEGER NOT NULL,
  claim TEXT NOT NULL,            -- verified fact (Official / independently confirmed)
  interpretation TEXT NOT NULL,   -- 2KBuildScout interpretation. Never an official 2K statement.
  confidence TEXT NOT NULL DEFAULT 'medium',
  evidence_refs TEXT,             -- JSON array of research_evidence.source_ref
  sort_order INTEGER NOT NULL DEFAULT 1,
  created_at TEXT NOT NULL DEFAULT CURRENT_TIMESTAMP,
  updated_at TEXT NOT NULL DEFAULT CURRENT_TIMESTAMP,
  FOREIGN KEY (card_id) REFERENCES research_cards(id)
);

-- ---------------------------------------------------------------------------
-- 2. evidence checklist fields
-- ---------------------------------------------------------------------------
ALTER TABLE research_evidence ADD COLUMN source_ref TEXT;
ALTER TABLE research_evidence ADD COLUMN published_at TEXT;

UPDATE research_evidence SET source_ref = 'CR-' || id WHERE source_ref IS NULL;

-- ---------------------------------------------------------------------------
-- 3. Official evidence — 2K Newsroom, published 2026-08-18, retrieved 2026-09-09
--    https://newsroom.2k.com/news/nbar-2k27-myplayer-builder-introduces-female-myplayers-badge-tokens-and-the-all-new-synergy-system
-- ---------------------------------------------------------------------------
INSERT INTO research_evidence
  (card_id, evidence_type, title, source_name, source_url, evidence_summary, evidence_strength, is_independent, captured_at, published_at, source_ref)
VALUES
-- Two-Way Wing (BD-027-003)
((SELECT id FROM research_cards WHERE card_code='BD-027-003'), 'official',
 'NBA 2K27 MyPLAYER Builder Introduces Female MyPLAYERs, Badge Tokens, and the All-New Synergy System',
 '2K Newsroom (Official)',
 'https://newsroom.2k.com/news/nbar-2k27-myplayer-builder-introduces-female-myplayers-badge-tokens-and-the-all-new-synergy-system',
 'NBA 2K27''s MyPLAYER Builder features six disciplines — Shooting, Finishing, Playmaking, Defense, Rebounding, and Physicals.',
 'high', 1, '2026-09-09', '2026-08-18', 'OFF-2K27-001'),
((SELECT id FROM research_cards WHERE card_code='BD-027-003'), 'official',
 'NBA 2K27 MyPLAYER Builder Introduces Female MyPLAYERs, Badge Tokens, and the All-New Synergy System',
 '2K Newsroom (Official)',
 'https://newsroom.2k.com/news/nbar-2k27-myplayer-builder-introduces-female-myplayers-badge-tokens-and-the-all-new-synergy-system',
 'The Synergy system has 16 total slots when fully unlocked; the full total is not the same as the number available at the start of the game.',
 'high', 1, '2026-09-09', '2026-08-18', 'OFF-2K27-002'),
((SELECT id FROM research_cards WHERE card_code='BD-027-003'), 'official',
 'NBA 2K27 MyPLAYER Builder Introduces Female MyPLAYERs, Badge Tokens, and the All-New Synergy System',
 '2K Newsroom (Official)',
 'https://newsroom.2k.com/news/nbar-2k27-myplayer-builder-introduces-female-myplayers-badge-tokens-and-the-all-new-synergy-system',
 'Build Specialization adds Physicals as a sixth discipline, with 10 objective-based quests per track yielding Cap Breakers.',
 'high', 1, '2026-09-09', '2026-08-18', 'OFF-2K27-003'),

-- Defensive Anchor (BD-027-005)
((SELECT id FROM research_cards WHERE card_code='BD-027-005'), 'official',
 'NBA 2K27 MyPLAYER Builder Introduces Female MyPLAYERs, Badge Tokens, and the All-New Synergy System',
 '2K Newsroom (Official)',
 'https://newsroom.2k.com/news/nbar-2k27-myplayer-builder-introduces-female-myplayers-badge-tokens-and-the-all-new-synergy-system',
 'NBA 2K27''s MyPLAYER Builder features six disciplines — Shooting, Finishing, Playmaking, Defense, Rebounding, and Physicals.',
 'high', 1, '2026-09-09', '2026-08-18', 'OFF-2K27-004'),
((SELECT id FROM research_cards WHERE card_code='BD-027-005'), 'official',
 'NBA 2K27 MyPLAYER Builder Introduces Female MyPLAYERs, Badge Tokens, and the All-New Synergy System',
 '2K Newsroom (Official)',
 'https://newsroom.2k.com/news/nbar-2k27-myplayer-builder-introduces-female-myplayers-badge-tokens-and-the-all-new-synergy-system',
 'NBA 2K27 has 53 Badges governed by Badge Tokens.',
 'high', 1, '2026-09-09', '2026-08-18', 'OFF-2K27-005'),
((SELECT id FROM research_cards WHERE card_code='BD-027-005'), 'official',
 'NBA 2K27 MyPLAYER Builder Introduces Female MyPLAYERs, Badge Tokens, and the All-New Synergy System',
 '2K Newsroom (Official)',
 'https://newsroom.2k.com/news/nbar-2k27-myplayer-builder-introduces-female-myplayers-badge-tokens-and-the-all-new-synergy-system',
 'Build Specialization adds Physicals as a sixth discipline with objective-based Cap Breakers.',
 'high', 1, '2026-09-09', '2026-08-18', 'OFF-2K27-006'),

-- Scoring Playmaker (BD-027-001)
((SELECT id FROM research_cards WHERE card_code='BD-027-001'), 'official',
 'NBA 2K27 MyPLAYER Builder Introduces Female MyPLAYERs, Badge Tokens, and the All-New Synergy System',
 '2K Newsroom (Official)',
 'https://newsroom.2k.com/news/nbar-2k27-myplayer-builder-introduces-female-myplayers-badge-tokens-and-the-all-new-synergy-system',
 'NBA 2K27''s MyPLAYER Builder features six disciplines — Shooting, Finishing, Playmaking, Defense, Rebounding, and Physicals.',
 'high', 1, '2026-09-09', '2026-08-18', 'OFF-2K27-007'),
((SELECT id FROM research_cards WHERE card_code='BD-027-001'), 'official',
 'NBA 2K27 MyPLAYER Builder Introduces Female MyPLAYERs, Badge Tokens, and the All-New Synergy System',
 '2K Newsroom (Official)',
 'https://newsroom.2k.com/news/nbar-2k27-myplayer-builder-introduces-female-myplayers-badge-tokens-and-the-all-new-synergy-system',
 'Badge Loadouts let players save different Badge combinations and swap the active Loadout before tip-off; each MyPLAYER starts with one Loadout, with three more available through REP, Challenges, and Crews.',
 'high', 1, '2026-09-09', '2026-08-18', 'OFF-2K27-008'),
((SELECT id FROM research_cards WHERE card_code='BD-027-001'), 'official',
 'NBA 2K27 MyPLAYER Builder Introduces Female MyPLAYERs, Badge Tokens, and the All-New Synergy System',
 '2K Newsroom (Official)',
 'https://newsroom.2k.com/news/nbar-2k27-myplayer-builder-introduces-female-myplayers-badge-tokens-and-the-all-new-synergy-system',
 'The Synergy system has 16 total slots when fully unlocked, split into Fuse and Reaction Badges, and can push Badges beyond their max potential, even to Legend tier.',
 'high', 1, '2026-09-09', '2026-08-18', 'OFF-2K27-009'),

-- Shot-Creating Guard (BD-027-002)
((SELECT id FROM research_cards WHERE card_code='BD-027-002'), 'official',
 'NBA 2K27 MyPLAYER Builder Introduces Female MyPLAYERs, Badge Tokens, and the All-New Synergy System',
 '2K Newsroom (Official)',
 'https://newsroom.2k.com/news/nbar-2k27-myplayer-builder-introduces-female-myplayers-badge-tokens-and-the-all-new-synergy-system',
 'NBA 2K27''s MyPLAYER Builder features six disciplines — Shooting, Finishing, Playmaking, Defense, Rebounding, and Physicals.',
 'high', 1, '2026-09-09', '2026-08-18', 'OFF-2K27-010'),
((SELECT id FROM research_cards WHERE card_code='BD-027-002'), 'official',
 'NBA 2K27 MyPLAYER Builder Introduces Female MyPLAYERs, Badge Tokens, and the All-New Synergy System',
 '2K Newsroom (Official)',
 'https://newsroom.2k.com/news/nbar-2k27-myplayer-builder-introduces-female-myplayers-badge-tokens-and-the-all-new-synergy-system',
 'Takeover Progression spans five disciplines with 19 unlockable Takeover Abilities and specialized Perks (Accelerator, Longevity, Overdrive).',
 'high', 1, '2026-09-09', '2026-08-18', 'OFF-2K27-011'),
((SELECT id FROM research_cards WHERE card_code='BD-027-002'), 'official',
 'NBA 2K27 MyPLAYER Builder Introduces Female MyPLAYERs, Badge Tokens, and the All-New Synergy System',
 '2K Newsroom (Official)',
 'https://newsroom.2k.com/news/nbar-2k27-myplayer-builder-introduces-female-myplayers-badge-tokens-and-the-all-new-synergy-system',
 'The Synergy system has 16 total slots when fully unlocked; the full total is not the same as the number available at the start of the game.',
 'high', 1, '2026-09-09', '2026-08-18', 'OFF-2K27-012');

-- ---------------------------------------------------------------------------
-- 4. Direction insights — claim (fact) vs interpretation (2KBuildScout reading)
-- ---------------------------------------------------------------------------
INSERT INTO card_insights
  (card_id, claim, interpretation, confidence, evidence_refs, sort_order)
VALUES
-- Two-Way Wing
((SELECT id FROM research_cards WHERE card_code='BD-027-003'),
 'The NBA 2K27 Builder has six disciplines, so a build cannot be planned around a single attribute.',
 'A Two-Way Wing splits resources across Shooting, Defense, and Physicals at minimum. That balance is the point of the direction — and also its main cost: no single attribute reaches an elite level.',
 'medium', '["OFF-2K27-001"]', 1),
((SELECT id FROM research_cards WHERE card_code='BD-027-003'),
 'Synergy has 16 total slots when fully unlocked, and those slots can push Badges beyond their max potential.',
 'Synergy is a scarce, progressively unlocked resource. A balanced wing gets moderate synergy coverage across defensive and shooting badges rather than elite depth in one category — plan for that, not for 16 slots on day one.',
 'medium', '["OFF-2K27-002"]', 2),
((SELECT id FROM research_cards WHERE card_code='BD-027-003'),
 'Build Specialization adds Physicals as a sixth discipline, with 10 objective-based quests per track.',
 'Specialization is a second decision layer on top of the base build. It tips a wing toward either a defense-first or shooting-first identity, so commit to the track that matches your primary role.',
 'medium', '["OFF-2K27-003"]', 3),

-- Defensive Anchor
((SELECT id FROM research_cards WHERE card_code='BD-027-005'),
 'The six disciplines include Rebounding and Physicals as full allocation tracks.',
 'If your main value is defense, rebounding, and interior physicality, build resources should serve those abilities first rather than chasing perimeter offense. This is 2KBuildScout''s decision interpretation — not an official 2K recommendation.',
 'medium', '["OFF-2K27-004"]', 1),
((SELECT id FROM research_cards WHERE card_code='BD-027-005'),
 'NBA 2K27 has 53 Badges governed by Badge Tokens.',
 'An anchor extracts the most value by concentrating its badge and token budget on defensive and rebounding categories, instead of spreading thin across all six disciplines.',
 'medium', '["OFF-2K27-005"]', 2),
((SELECT id FROM research_cards WHERE card_code='BD-027-005'),
 'Build Specialization adds Physicals as a discipline with objective-based Cap Breakers.',
 'The Physicals track directly feeds the anchor identity. Strength and mobility thresholds determine whether you can hold the paint or get hunted on switches.',
 'medium', '["OFF-2K27-006"]', 3),

-- Scoring Playmaker
((SELECT id FROM research_cards WHERE card_code='BD-027-001'),
 'The six-discipline system forces explicit trade-offs between Shooting, Playmaking, Defense, Finishing, Rebounding, and Physicals.',
 'A Scoring Playmaker carries dual offensive responsibility — creating shots for others and scoring itself. Splitting resources across Shooting and Playmaking makes this one of the most complex allocations among the four directions.',
 'medium', '["OFF-2K27-007"]', 1),
((SELECT id FROM research_cards WHERE card_code='BD-027-001'),
 'Badge Loadouts can be swapped before tip-off, and each MyPLAYER starts with one Loadout.',
 'Loadouts let a scoring playmaker shift badge emphasis between games — more creation against switching defenses, more shooting against drop coverage — without rebuilding the player.',
 'medium', '["OFF-2K27-008"]', 2),
((SELECT id FROM research_cards WHERE card_code='BD-027-001'),
 'Synergy''s 16 total slots (Fuse + Reaction) are an end-state unlocked through play, not a starting budget.',
 'Early on, synergy choices should amplify the shooting and playmaking badge package instead of chasing coverage everywhere. Breadth is the trap; depth on your two offensive identities is the payoff.',
 'medium', '["OFF-2K27-009"]', 3),

-- Shot-Creating Guard
((SELECT id FROM research_cards WHERE card_code='BD-027-002'),
 'The six-discipline system makes simultaneous investment in ball handling, shooting, and playmaking expensive.',
 'Self-created offense requires a three-way split across creation attributes, which leaves little budget for defense. Expect to give something up on that end — that trade-off is structural, not a build mistake.',
 'medium', '["OFF-2K27-010"]', 1),
((SELECT id FROM research_cards WHERE card_code='BD-027-002'),
 'Takeover Progression spans five disciplines with 19 unlockable Takeover Abilities and Perks (Accelerator, Longevity, Overdrive).',
 'A shot-creator gains the most from takeover abilities and perks that amplify self-creation and momentum. Pick the takeover that matches your isolation identity rather than a generic one.',
 'medium', '["OFF-2K27-011"]', 2),
((SELECT id FROM research_cards WHERE card_code='BD-027-002'),
 'Synergy''s 16 total slots when fully unlocked are not the same as the starting count.',
 'Early synergy should reinforce the shot-creation core (Fuse/Reaction badges around your primary scoring badges) instead of chasing coverage. The full 16-slot board is a long-term target.',
 'low', '["OFF-2K27-012"]', 3);

-- Mark official evidence as independently verified today
UPDATE research_cards SET last_verified_at = '2026-09-09'
WHERE card_code IN ('BD-027-001','BD-027-002','BD-027-003','BD-027-005');
