/**
 * Circle deliveries the webhook logger received at the subscription endpoint, newest first.
 * @returns {Promise<Array<{ receivedAt: number, body: object }>>}
 */
export const getWebhookEvents = async ({ endpoint }) => {
  const url = new URL(endpoint);
  const response = await fetch(`${url.origin}/events?path=${encodeURIComponent(url.pathname)}`);
  const res = await response.json();

  if (!response.ok) {
    console.error('Failed to fetch webhook events', res);

    return [];
  }

  console.log('Fetched webhook events', res);

  return res;
};
