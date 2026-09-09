import type { APIRoute } from 'astro';
import { success } from '@/lib/response';

export const prerender = false;

export const GET: APIRoute = async () => {
  return success({
    status: 'ok',
    service: '2kbuildscout-api',
    version: '1.0.0',
  });
};
