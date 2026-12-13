// Shipsite events: the one helper that reports the plan's key events.
// Browser side: track(name, props) POSTs {name, path, props, sid} to the site's
// own Worker at /api/shipsite/events. Server side: insertSiteEvent writes the row.

export interface SiteEventRow {
  name: string;
  path: string;
  props: Record<string, unknown>;
  sid?: string;
}

const ENDPOINT = '/api/_site/events';

export function eventId(): string {
  const bytes = new Uint8Array(8);
  crypto.getRandomValues(bytes);
  return (
    'evt_' +
    Array.from(bytes, (b) => b.toString(16).padStart(2, '0')).join('')
  );
}

export function ensureEventsTable(db: D1Database): Promise<D1Result>[] {
  return Promise.all([
    db
      .prepare(
        `CREATE TABLE IF NOT EXISTS shipsite_events (
          id TEXT PRIMARY KEY,
          name TEXT,
          path TEXT,
          props TEXT,
          occurred_at TEXT,
          sid TEXT
        )`
      )
      .run(),
    db
      .prepare(
        'CREATE INDEX IF NOT EXISTS idx_shipsite_events_occurred_at ON shipsite_events (occurred_at)'
      )
      .run(),
  ]) as Promise<D1Result>[];
}

export async function insertSiteEvent(
  db: D1Database,
  event: SiteEventRow
): Promise<void> {
  await ensureEventsTable(db);
  await db
    .prepare(
      'INSERT INTO shipsite_events (id, name, path, props, occurred_at, sid) VALUES (?, ?, ?, ?, ?, ?)'
    )
    .bind(
      eventId(),
      event.name,
      event.path,
      JSON.stringify(event.props ?? {}),
      new Date().toISOString(),
      event.sid ?? ''
    )
    .run();
  // Insert only: the 90-day cleanup is a separate operation requiring
  // explicit owner authorization; never a side effect of an event insert.
}

type Props = Record<string, string | number | boolean>;

/** Report a key event: page_view, task_start, task_complete, task_error, export. */
export function track(name: string, props: Props = {}): void {
  if (typeof window === 'undefined') return;
  // Clarity: one event per step, then the funnel step tag (production only).
  const w = window as unknown as Record<string, unknown>;
  if (typeof w.clarity === 'function') {
    const clarity = w.clarity as (...args: unknown[]) => void;
    clarity('event', name);
    clarity('set', 'funnel_step', name);
  }
  const payload = JSON.stringify({
    name,
    path: window.location.pathname,
    props,
    sid: '', // filled only in "session" mode after consent
  });
  const url = ENDPOINT;
  if (navigator.sendBeacon) {
    navigator.sendBeacon(url, new Blob([payload], { type: 'application/json' }));
    return;
  }
  fetch(url, {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: payload,
    keepalive: true,
  }).catch(() => {});
}
