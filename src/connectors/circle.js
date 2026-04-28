export class CircleConnector {
  apikey = null;

  constructor(apikey) {
    this.apikey = apikey;
  }

  makeRequest = async ({ endpoint, method, queryParams, body }) => {
    const queryString = queryParams
      ? Object.entries(queryParams).map(([key, value]) => `${key}=${value}`).join('&')
      : '';
    const response = await fetch(`https://api-sandbox.circle.com${endpoint}?${queryString}`, {
      body,
      method,
      headers: {
        'Authorization': `Bearer ${this.apikey}`
      }
    });

    const result = await response.json();

    return result.data;
  };

  getBalances = async () => {
    const balances = await this.makeRequest({
      endpoint: '/v1/businessAccount/balances',
      method: 'GET',
    });

    console.log('Fetched balances', balances);

    return balances;
  };
}