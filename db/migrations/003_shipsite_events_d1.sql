-- 2KBuildScout — Shipsite measurement events (D1, additive)
-- Stores the events POSTed to /api/_site/events and the Worker's own funnel rows.
-- id is "evt_" (browser events) or "evs_" (Worker-written) + 16 lowercase hex characters.
-- Additive only: table and indexes. No deletion trigger; the 90-day cleanup is a
-- separate operation that requires explicit owner authorization.

CREATE TABLE IF NOT EXISTS shipsite_events (
  id TEXT PRIMARY KEY,
  name TEXT,
  path TEXT,
  props TEXT,
  occurred_at TEXT,
  sid TEXT
);

CREATE INDEX IF NOT EXISTS idx_shipsite_events_occurred_at ON shipsite_events (occurred_at);
CREATE INDEX IF NOT EXISTS idx_shipsite_events_name ON shipsite_events (name);
CREATE INDEX IF NOT EXISTS idx_shipsite_events_sid ON shipsite_events (sid);
