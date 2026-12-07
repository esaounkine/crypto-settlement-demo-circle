const DAY_MS = 86_400_000;
const CORS_HEADERS = { 'Access-Control-Allow-Origin': '*' };

// Workers load the fetch handler from the default export.
export default {
  fetch: async (request, env) => {
    const url = new URL(request.url);

    if (request.method === 'GET' && url.pathname === '/events') {
      return getDeliveries(env, url.searchParams.get('path'));
    }

    const text = await request.text();

    console.log({
      method: request.method,
      url: request.url,
      headers: Object.fromEntries(request.headers),
      body: parseJson(text),
    });

    return new Response(null, { status: 200 });
  },
};

// Reads the deliveries back from this worker's own Workers Logs. Knowing the webhook path
// is the only access check: the needle narrows the search, the exact path match decides.
const getDeliveries = async (env, path) => {
  const res = await fetch(
    `https://api.cloudflare.com/client/v4/accounts/${env.CLOUDFLARE_ACCOUNT_ID}/workers/observability/telemetry/query`,
    {
      method: 'POST',
      headers: {
        'Authorization': `Bearer ${env.CLOUDFLARE_API_TOKEN}`,
        'Content-Type': 'application/json',
      },
      body: JSON.stringify({
        queryId: 'webhook-deliveries',
        dry: true,
        view: 'events',
        limit: 100,
        timeframe: { from: Date.now() - DAY_MS, to: Date.now() },
        parameters: { needle: { value: path, matchCase: true } },
      }),
    },
  );
  const json = await res.json();

  if (!res.ok) {
    return Response.json(json, { status: 502, headers: CORS_HEADERS });
  }

  const deliveries = (json.result.events?.events ?? [])
    .filter(e => e.source?.method === 'POST' && new URL(e.source.url).pathname === path)
    .map(e => ({ receivedAt: e.timestamp, body: e.source.body }))
    .toSorted((a, b) => b.receivedAt - a.receivedAt);

  return Response.json(deliveries, { headers: CORS_HEADERS });
};

const parseJson = (text) => {
  try {
    return JSON.parse(text);
  } catch {
    return text;
  }
};
