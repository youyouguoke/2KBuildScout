-- 2KBuildScout — Shipsite measurement events
-- Stores the events POSTed to /api/shipsite/events and the Worker's own funnel rows.
-- id is "evt_" (browser events) or "evs_" (Worker-written) + 16 lowercase hex characters.

CREATE TABLE IF NOT EXISTS shipsite_events (
  id TEXT PRIMARY KEY,
  name TEXT,
  path TEXT,
  props TEXT,
  occurred_at TEXT,
  sid TEXT
);

CREATE INDEX IF NOT EXISTS idx_shipsite_events_occurred_at ON shipsite_events (occurred_at);
