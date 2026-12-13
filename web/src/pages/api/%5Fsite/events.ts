import type { APIRoute } from 'astro';
import { success, error } from '@/lib/response';
import { insertSiteEvent } from '@/lib/site-events';

export const prerender = false;

// Astro decodes %5F to _, so this file serves POST /api/_site/events.
// Only the Worker's own code writes these; a browser report of them is no payment.
const WORKER_ONLY = ['purchase', 'refund', 'checkout_started', 'checkout_completed'];

const NAME_RE = /^[a-z][a-z0-9_]{1,39}$/;
const RATE_LIMIT_MS = 60_000;
const RATE_MAX = 120;
const hits = new Map<string, { count: number; reset: number }>();

function rateLimited(key: string): boolean {
  const now = Date.now();
  const h = hits.get(key);
  if (!h || now > h.reset) {
    hits.set(key, { count: 1, reset: now + RATE_LIMIT_MS });
    return false;
  }
  h.count += 1;
  return h.count > RATE_MAX;
}

function visitorKey(request: Request): string {
  const qa = request.headers.get('x-shipsite-qa-visit');
  if (qa) return 'qa:' + qa.slice(0, 64);
  return (
    (request.headers.get('cf-connecting-ip') ||
      request.headers.get('x-forwarded-for') ||
      'unknown') as string
  );
}

function shortText(v: unknown, max: number): string {
  return typeof v === 'string' ? v.slice(0, max) : '';
}

export const OPTIONS: APIRoute = () =>
  new Response(null, {
    status: 204,
    headers: {
      'Access-Control-Allow-Origin': '*',
      'Access-Control-Allow-Methods': 'POST, OPTIONS',
      'Access-Control-Allow-Headers': 'Content-Type',
    },
  });

export const POST: APIRoute = async ({ request, locals }) => {
  const env = (locals as any).runtime?.env ?? (locals as any).env;

  let body: Record<string, unknown>;
  try {
    body = await request.json();
  } catch {
    return error('bad_request', 'Expected a JSON body', 400);
  }

  const name = String(body?.name ?? '');
  if (!NAME_RE.test(name)) {
    return error('bad_request', 'Invalid event name', 400);
  }
  if (WORKER_ONLY.includes(name)) {
    return error('forbidden_name', 'This event is written only by the Worker', 400);
  }

  const path = shortText(body?.path, 512);
  if (!path.startsWith('/')) {
    return error('bad_request', 'Invalid path', 400);
  }

  const rawProps = body?.props;
  if (rawProps !== undefined && rawProps !== null && typeof rawProps !== 'object') {
    return error('bad_request', 'props must be an object', 400);
  }
  // A few short values only: never what the visitor typed or uploaded, never an email.
  const props: Record<string, string | number | boolean> = {};
  for (const [k, v] of Object.entries(rawProps ?? {}).slice(0, 20)) {
    if (!/^[a-z][a-z0-9_]{0,39}$/.test(k)) continue;
    if (typeof v === 'string') props[k] = v.slice(0, 200);
    else if (typeof v === 'number' || typeof v === 'boolean') props[k] = v;
  }
  const sid = /^[0-9a-f]{16}$/.test(String(body?.sid ?? ''))
    ? String(body?.sid)
    : '';

  if (rateLimited(visitorKey(request))) {
    return error('rate_limited', 'Too many events', 429);
  }

  if (!env?.DB) {
    // No D1 bound: acknowledge so the page never sees an error, store nothing.
    return success({ received: false }, 200);
  }

  try {
    await insertSiteEvent(env.DB, { name, path, props, sid });
  } catch (e) {
    return error('storage_error', 'Could not store the event', 500);
  }

  return success({ received: true }, 200);
};
