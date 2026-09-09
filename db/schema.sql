-- 2KBuildScout MVP D1 Schema
-- Version Isolated / Evidence First

-- Game versions
CREATE TABLE IF NOT EXISTS game_versions (
  id INTEGER PRIMARY KEY AUTOINCREMENT,
  game_code TEXT NOT NULL,
  version_code TEXT NOT NULL,
  display_name TEXT NOT NULL,
  release_date TEXT,
  early_access_date TEXT,
  status TEXT NOT NULL DEFAULT 'planned',
  is_current INTEGER NOT NULL DEFAULT 0,
  created_at TEXT NOT NULL DEFAULT CURRENT_TIMESTAMP,
  updated_at TEXT NOT NULL DEFAULT CURRENT_TIMESTAMP,
  UNIQUE(game_code, version_code)
);

-- Priority types (e.g. shooting, playmaking)
CREATE TABLE IF NOT EXISTS priority_types (
  id INTEGER PRIMARY KEY AUTOINCREMENT,
  code TEXT NOT NULL UNIQUE,
  display_name TEXT NOT NULL,
  sort_order INTEGER NOT NULL DEFAULT 0
);

-- Research cards
CREATE TABLE IF NOT EXISTS research_cards (
  id INTEGER PRIMARY KEY AUTOINCREMENT,
  card_code TEXT NOT NULL,
  game_version_id INTEGER NOT NULL,
  position TEXT NOT NULL,
  mode TEXT NOT NULL,
  direction TEXT NOT NULL,
  who_is_it_for TEXT NOT NULL,
  strengths_json TEXT NOT NULL,
  trade_offs_json TEXT NOT NULL,
  verification_status TEXT NOT NULL DEFAULT 'pending',
  confidence TEXT NOT NULL DEFAULT 'low',
  is_recommendable INTEGER NOT NULL DEFAULT 0,
  display_priority INTEGER NOT NULL DEFAULT 99,
  notes TEXT,
  last_verified_at TEXT,
  created_at TEXT NOT NULL DEFAULT CURRENT_TIMESTAMP,
  updated_at TEXT NOT NULL DEFAULT CURRENT_TIMESTAMP,
  FOREIGN KEY (game_version_id) REFERENCES game_versions(id),
  UNIQUE(game_version_id, card_code)
);

-- Many-to-many priorities on research cards
CREATE TABLE IF NOT EXISTS research_card_priorities (
  card_id INTEGER NOT NULL,
  priority_id INTEGER NOT NULL,
  priority_rank INTEGER NOT NULL DEFAULT 1,
  PRIMARY KEY (card_id, priority_id),
  FOREIGN KEY (card_id) REFERENCES research_cards(id),
  FOREIGN KEY (priority_id) REFERENCES priority_types(id)
);

-- Evidence sources per research card
CREATE TABLE IF NOT EXISTS research_evidence (
  id INTEGER PRIMARY KEY AUTOINCREMENT,
  card_id INTEGER NOT NULL,
  evidence_type TEXT NOT NULL,
  title TEXT,
  source_name TEXT,
  source_url TEXT NOT NULL,
  evidence_summary TEXT,
  evidence_strength TEXT DEFAULT 'medium',
  is_independent INTEGER NOT NULL DEFAULT 1,
  captured_at TEXT,
  notes TEXT,
  source_ref TEXT,
  published_at TEXT,
  created_at TEXT NOT NULL DEFAULT CURRENT_TIMESTAMP,
  FOREIGN KEY (card_id) REFERENCES research_cards(id)
);

-- Card insights: claim (verified fact) vs interpretation (2KBuildScout reading)
CREATE TABLE IF NOT EXISTS card_insights (
  id INTEGER PRIMARY KEY AUTOINCREMENT,
  card_id INTEGER NOT NULL,
  claim TEXT NOT NULL,
  interpretation TEXT NOT NULL,
  confidence TEXT NOT NULL DEFAULT 'medium',
  evidence_refs TEXT,
  sort_order INTEGER NOT NULL DEFAULT 1,
  created_at TEXT NOT NULL DEFAULT CURRENT_TIMESTAMP,
  updated_at TEXT NOT NULL DEFAULT CURRENT_TIMESTAMP,
  FOREIGN KEY (card_id) REFERENCES research_cards(id)
);

-- Planner rules: input -> card mapping
CREATE TABLE IF NOT EXISTS planner_rules (
  id INTEGER PRIMARY KEY AUTOINCREMENT,
  game_version_id INTEGER NOT NULL,
  position TEXT NOT NULL,
  mode TEXT NOT NULL,
  direction_card_id INTEGER,
  priority_match_type TEXT NOT NULL DEFAULT 'contains_all',
  priority_values_json TEXT NOT NULL,
  rule_status TEXT NOT NULL DEFAULT 'active',
  rule_priority INTEGER NOT NULL DEFAULT 100,
  exact_enabled INTEGER NOT NULL DEFAULT 1,
  partial_enabled INTEGER NOT NULL DEFAULT 1,
  related_enabled INTEGER NOT NULL DEFAULT 1,
  notes TEXT,
  created_at TEXT NOT NULL DEFAULT CURRENT_TIMESTAMP,
  updated_at TEXT NOT NULL DEFAULT CURRENT_TIMESTAMP,
  FOREIGN KEY (game_version_id) REFERENCES game_versions(id),
  FOREIGN KEY (direction_card_id) REFERENCES research_cards(id)
);

-- Fallback rules for not_sure / no_match
CREATE TABLE IF NOT EXISTS planner_fallback_rules (
  id INTEGER PRIMARY KEY AUTOINCREMENT,
  game_version_id INTEGER NOT NULL,
  condition_type TEXT NOT NULL,
  condition_json TEXT NOT NULL,
  action_type TEXT NOT NULL,
  action_payload_json TEXT,
  is_active INTEGER NOT NULL DEFAULT 1,
  priority INTEGER NOT NULL DEFAULT 100,
  created_at TEXT NOT NULL DEFAULT CURRENT_TIMESTAMP,
  FOREIGN KEY (game_version_id) REFERENCES game_versions(id)
);

-- Rejected cards (audit trail)
CREATE TABLE IF NOT EXISTS rejected_cards (
  id INTEGER PRIMARY KEY AUTOINCREMENT,
  original_card_code TEXT NOT NULL,
  game_version_id INTEGER NOT NULL,
  position TEXT,
  mode TEXT,
  direction TEXT,
  rejection_reason TEXT NOT NULL,
  rejected_at TEXT NOT NULL,
  notes TEXT,
  FOREIGN KEY (game_version_id) REFERENCES game_versions(id)
);

-- Analytics events
CREATE TABLE IF NOT EXISTS analytics_events (
  id INTEGER PRIMARY KEY AUTOINCREMENT,
  session_id TEXT,
  event_name TEXT NOT NULL,
  game_version_id INTEGER,
  page_path TEXT,
  card_id INTEGER,
  properties_json TEXT,
  created_at TEXT NOT NULL DEFAULT CURRENT_TIMESTAMP,
  FOREIGN KEY (game_version_id) REFERENCES game_versions(id),
  FOREIGN KEY (card_id) REFERENCES research_cards(id)
);
