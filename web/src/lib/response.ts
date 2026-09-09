export function jsonResponse(data: unknown, status = 200, extraHeaders?: Record<string, string>) {
  return new Response(JSON.stringify(data), {
    status,
    headers: {
      'Content-Type': 'application/json',
      'Access-Control-Allow-Origin': '*',
      'Access-Control-Allow-Methods': 'GET, POST, OPTIONS',
      'Access-Control-Allow-Headers': 'Content-Type',
      ...extraHeaders,
    },
  });
}

export function success(data: unknown, status = 200) {
  return jsonResponse({ success: true, data }, status);
}

export function error(code: string, message: string, status = 400) {
  return jsonResponse({ success: false, error: { code, message } }, status);
}
