-- 2KBuildScout MVP Seed Data
-- Game versions must be inserted first to generate predictable IDs

INSERT INTO game_versions (game_code, version_code, display_name, release_date, early_access_date, status, is_current) VALUES
  ('NBA2K', '2K26', 'NBA 2K26', '2025-09-05', NULL, 'archived', 0),
  ('NBA2K', '2K27', 'NBA 2K27', NULL, '2026-08-26', 'early_access', 1),
  ('NBA2K', '2K28', 'NBA 2K28', NULL, NULL, 'planned', 0);

-- Priority types
INSERT INTO priority_types (code, display_name, sort_order) VALUES
  ('shooting', 'Shooting', 1),
  ('playmaking', 'Playmaking', 2),
  ('ball_handling', 'Ball Handling', 3),
  ('defense', 'Defense', 4),
  ('rebounding', 'Rebounding', 5),
  ('finishing', 'Finishing', 6);

-- Research cards
-- IDs will be 1..5 in this order
INSERT INTO research_cards (
  card_code, game_version_id, position, mode, direction, who_is_it_for,
  strengths_json, trade_offs_json, verification_status, confidence,
  is_recommendable, display_priority, notes, last_verified_at
) VALUES
(
  'BD-027-001', 2, 'pg', 'rec', 'Scoring Playmaker',
  'For Rec players who want to create offense while maintaining reliable perimeter scoring without putting all their points into defense.',
  '["Drive-and-kick playmaking","Creates perimeter pressure","Can create offense independently","Can take on primary ball-handling responsibilities"]',
  '["Limited investment in defensive attributes","Smaller PG builds may have limitations as finishers","Over-investing in shooting and ball handling further limits defensive investment"]',
  'pending', 'medium', 1, 2,
  'Two independent sources point in the same direction, but exact attribute thresholds have not been confirmed by official or hands-on sources.',
  '2026-08-27'
),
(
  'BD-027-002', 2, 'sg', 'park', 'Shot-Creating Guard',
  'For shooting guards who play a lot of Park isolation or small-sided games and need to create their own shots and offense.',
  '["Creates space for self-generated shots","On-ball driving","Change-of-direction moves","Can stretch the perimeter","Can take on some shot-creation responsibility"]',
  '["Defensive investment may be lower","Smaller builds may have limitations as finishers","Over-prioritizing offense can reduce team defensive contribution"]',
  'pending', 'low', 1, 3,
  'Original sources lean toward off-ball guard / secondary creator roles; Park-specific evidence still needs Phase 1 supplementation.',
  '2026-08-27'
),
(
  'BD-027-003', 2, 'sf', 'rec', 'Two-Way Wing',
  'For wing players who want to contribute on both ends of the floor, switch across multiple positions, and improve team fit in Rec.',
  '["Contributes on both ends of the floor","Strong perimeter defensive coverage","Can switch to a certain extent","Has perimeter shooting ability","High team fit in Rec"]',
  '["Individual attributes may not reach elite levels","Attribute points cannot be heavily concentrated in one area","Less specialized than a pure Shooting or pure Lockdown build"]',
  'pending', 'medium', 1, 1,
  'Two independent sources are highly consistent; 2K27-specific Lockdown content points the high-defense specialist direction mainly at SF/SG.',
  '2026-08-27'
),
(
  'BD-027-004', 2, 'pf', 'rec', 'Defensive Big',
  'For PF players who want to focus on rebounding, rim protection, help defense and interior defense in Rec rather than primary shot creation.',
  '["Rebounding","Rim protection","Help defense","Second-chance opportunities"]',
  '["Low perimeter threat","Limited offensive creation ability","If speed is low, switching to the perimeter can become a weakness"]',
  'pending', 'low', 0, 5,
  'Two sources are roughly aligned but not completely homogeneous; not included in Planner default recommendations, only as an adjacent reference direction.',
  '2026-08-27'
),
(
  'BD-027-005', 2, 'c', 'rec', 'Defensive Anchor',
  'For Center players who want to anchor the defense and control the glass in Rec without needing to create a lot of offense with the ball.',
  '["Defensive rebounding","Offensive rebounding","Rim protection","Shot blocking","Interior finishing"]',
  '["Limited perimeter threat","Speed may become a problem when switched onto the perimeter","Limited offensive creation"]',
  'pending', 'medium', 1, 1,
  'Two independent sources are highly consistent, including one from a builder-database-style site; will continue verification after official launch.',
  '2026-08-27'
);

-- Link priorities to cards
-- Card 1: shooting(1) + playmaking(2)
INSERT INTO research_card_priorities (card_id, priority_id, priority_rank) VALUES
  (1, 1, 1), (1, 2, 2);

-- Card 2: shooting(1) + ball_handling(3)
INSERT INTO research_card_priorities (card_id, priority_id, priority_rank) VALUES
  (2, 1, 1), (2, 3, 2);

-- Card 3: defense(4) + shooting(1)
INSERT INTO research_card_priorities (card_id, priority_id, priority_rank) VALUES
  (3, 4, 1), (3, 1, 2);

-- Card 4: defense(4) + rebounding(5)
INSERT INTO research_card_priorities (card_id, priority_id, priority_rank) VALUES
  (4, 4, 1), (4, 5, 2);

-- Card 5: rebounding(5) + defense(4)
INSERT INTO research_card_priorities (card_id, priority_id, priority_rank) VALUES
  (5, 5, 1), (5, 4, 2);

-- Evidence
INSERT INTO research_evidence (card_id, evidence_type, source_name, source_url, evidence_summary, evidence_strength, is_independent, captured_at) VALUES
  (1, 'creator', 'Ludo Guide', 'https://www.ludo.guide/guide/nba-2k27/player-builds-customization/point-guard-builds', 'PG direction emphasizes the combination of Playmaking and Shooting ability.', 'medium', 1, '2026-08-27'),
  (1, 'creator', 'Hone', 'https://hone.gg/blog/nba-2k27-best-builds/', 'PG direction recommends balancing ball handling, speed, shooting and defensive investment.', 'medium', 1, '2026-08-27'),
  (2, 'creator', 'Hone', 'https://hone.gg/blog/nba-2k27-best-builds/', 'Source covers PG speed, ball handling, perimeter defense and other attribute allocations, used as inferred reference for SG/Park direction.', 'low', 1, '2026-08-27'),
  (3, 'creator', 'Hone', 'https://hone.gg/blog/nba-2k27-best-builds/', 'SF/Wing two-way balanced direction receives consistent support from multiple sources.', 'medium', 1, '2026-08-27'),
  (3, 'creator', 'NBA 2K27 ZenScript', 'https://www.nba2k27zenscript.com/blog/nba-2k27-lockdown-defender-build-guide/', '2K27-specific Lockdown content points the high-defense specialist direction mainly at SF/SG.', 'medium', 1, '2026-08-27'),
  (4, 'tool', 'NBA2KLab', 'https://www.nba2klab.com/recommended-pfs', 'PF defensive/rebounding direction exists, but is not fully homogeneous with Stretch or Versatile PF directions.', 'medium', 1, '2026-08-27'),
  (4, 'creator', 'Hone', 'https://hone.gg/blog/nba-2k27-best-builds/', 'Partial support exists for PF defensive/rebounding direction.', 'low', 0, '2026-08-27'),
  (5, 'tool', 'NBA2KLab', 'https://www.nba2klab.com/recommended-centers', 'Center Defense + Rebounding combination is highly consistent, and the site provides builder database support.', 'high', 1, '2026-08-27'),
  (5, 'creator', 'NBA 2K27 ZenScript', 'https://www.nba2k27zenscript.com/blog/nba-2k27-best-center-build-zen-script-settings/', 'Center Defense + Rebounding direction receives consistent support.', 'medium', 1, '2026-08-27');

-- Planner rules
INSERT INTO planner_rules (game_version_id, position, mode, direction_card_id, priority_match_type, priority_values_json, rule_status, rule_priority, notes) VALUES
  (2, 'pg', 'rec', 1, 'contains_all', '["shooting","playmaking"]', 'active', 10, 'PG + Rec + Shooting + Playmaking -> Scoring Playmaker'),
  (2, 'sg', 'park', 2, 'contains_all', '["shooting","ball_handling"]', 'active', 20, 'SG + Park + Shooting + Ball Handling -> Shot-Creating Guard'),
  (2, 'sf', 'rec', 3, 'contains_all', '["defense","shooting"]', 'active', 10, 'SF + Rec + Defense + Shooting -> Two-Way Wing'),
  (2, 'c', 'rec', 5, 'contains_all', '["rebounding","defense"]', 'active', 10, 'C + Rec + Rebounding + Defense -> Defensive Anchor');

-- Fallback rules
INSERT INTO planner_fallback_rules (game_version_id, condition_type, condition_json, action_type, action_payload_json, priority) VALUES
  (2, 'position_not_sure', '{"position":"not_sure"}', 'reselect_prompt', '{"target_step":"position","message":"Pick the position you expect to play most often. We will give you a more relevant direction."}', 10),
  (2, 'mode_not_sure', '{"mode":"not_sure","position":"set"}', 'default_mode', '{"mode":"rec","reason":"Rec has the broadest evidence coverage in the MVP dataset."}', 20),
  (2, 'no_matching_rule', '{}', 'show_adjacent_directions', '{"max_results":2,"recommendable_only":true}', 100);

-- Rejected card audit trail
INSERT INTO rejected_cards (original_card_code, game_version_id, position, mode, direction, rejection_reason, rejected_at, notes) VALUES
  ('BD-002', 2, 'pg', 'rec', 'Two-Way Guard', '2K27-specific evidence places the high-defense specialist direction at SF/SG, directly conflicting with the PG direction assumption.', '2026-08-27', 'Not simply a lack of evidence, but active contradictory evidence, so it is excluded from the Planner.');

-- ---------------------------------------------------------------------------
-- V2.0 Evidence Upgrade seed data (official 2K evidence + direction insights)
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


UPDATE research_evidence SET source_ref = 'CR-' || id WHERE source_ref IS NULL;

-- Mark official evidence as independently verified today
UPDATE research_cards SET last_verified_at = '2026-09-09'
WHERE card_code IN ('BD-027-001','BD-027-002','BD-027-003','BD-027-005');
