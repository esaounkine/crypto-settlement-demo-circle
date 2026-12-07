import { v4 as uuidv4 } from 'uuid';

const queryParamsObjectToString = (queryParams) => {
  return queryParams
    ? '?' + Object.entries(queryParams)
    .toSorted((a, b) => a[0].localeCompare(b[0]))
    .map(([key, value]) => `${key}=${value}`).join('&')
    : '';
};

export class CircleConnector {
  apikey = null;

  constructor(apikey) {
    this.apikey = apikey;
  }

  async makeRequest(
    { endpoint, method, queryParams, body },
    options = {},
  ) {
    const queryString = queryParamsObjectToString(queryParams);
    const bodyString = JSON.stringify(body);

    const response = await fetch(`https://api-sandbox.circle.com${endpoint}${queryString}`, {
      body: bodyString,
      method,
      headers: {
        'Authorization': `Bearer ${this.apikey}`,
        'Content-type': 'application/json',
      },
    });

    if (method === 'DELETE') {
      return null;
    }

    const result = await response.json();

    return result.data;
  }

  /**
   * https://developers.circle.com/api-reference/circle-mint/account/list-business-balances
   * @returns {Promise<*>}
   */
  getBalances = async (options) => {
    const res = await this.makeRequest({
      endpoint: '/v1/businessAccount/balances',
      method: 'GET',
    }, options);

    console.log('Fetched balances', res);

    return res ?? { available: [], unsettled: [] };
  };

  /**
   * https://developers.circle.com/api-reference/circle-mint/account/list-business-wire-accounts
   * @returns {Promise<void>}
   */
  getBankAccounts = async (options) => {
    const res = await this.makeRequest({
      endpoint: '/v1/businessAccount/banks/wires',
      method: 'GET',
    }, options);

    console.log('Fetched wire bank accounts', res);

    return res ?? [];
  };

  /**
   * https://developers.circle.com/api-reference/circle-mint/account/create-business-wire-account
   * @returns {Promise<void>}
   */
  linkBankAccount = async (
    {
      iban,
      accountNumber,
      routingNumber,
      beneficiaryName,
      beneficiaryCity,
      beneficiaryCountry,
      beneficiaryLine1,
      beneficiaryPostalCode,
      beneficiaryLine2,
      beneficiaryDistrict,
      bankCountry,
      bankName,
      bankCity,
      bankLine1,
      bankLine2,
      bankDistrict,
    },
    options = {},
  ) => {
    const res = await this.makeRequest({
      endpoint: '/v1/businessAccount/banks/wires',
      method: 'POST',
      body: {
        idempotencyKey: uuidv4(),
        ...!iban?.length && {
          accountNumber: accountNumber?.length ? accountNumber : undefined,
          routingNumber: routingNumber?.length ? routingNumber : undefined,
        },
        iban: iban?.length ? iban : undefined,
        billingDetails: {
          name: beneficiaryName,
          city: beneficiaryCity,
          country: beneficiaryCountry,
          line1: beneficiaryLine1,
          line2: beneficiaryLine2,
          postalCode: beneficiaryPostalCode,
          district: beneficiaryDistrict,
        },
        bankAddress: {
          country: bankCountry,
          bankName: bankName,
          city: bankCity,
          line1: bankLine1,
          line2: bankLine2,
          district: bankDistrict,
        },
      },
    }, options);

    console.log('Created wire bank account', res);

    return res;
  };

  /**
   * https://developers.circle.com/circle-mint/quickstart-deposit-via-funds-transfer#3-get-wire-instructions
   * @returns {Promise<void>}
   */
  getWireInstructions = async (
    {
      bankAccountId, currency,
    },
    options = {},
  ) => {
    const res = await this.makeRequest({
      endpoint: `/v1/businessAccount/banks/wires/${bankAccountId}/instructions`,
      method: 'GET',
      queryParams: {
        currency: currency,
      },
    }, options);

    console.log('Fetched wire instructions', res);

    return res;
  };

  /**
   * https://developers.circle.com/api-reference/circle-mint/account/create-mock-wire-payment
   * @returns {Promise<void>}
   */
  mockWirePayment = async (
    {
      trackingRef, amount, currency, accountNumber, memo,
    },
    options = {},
  ) => {
    const res = await this.makeRequest({
      endpoint: '/v1/mocks/payments/wire',
      method: 'POST',
      body: {
        trackingRef: trackingRef,
        amount: {
          amount: amount,
          currency: currency,
        },
        beneficiaryBank: {
          accountNumber: accountNumber,
        },
        ...memo && { memo: memo },
      },
    }, options);

    console.log('Mocked wire payment', res);

    return res;
  };

  /**
   * https://developers.circle.com/api-reference/circle-mint/account/get-business-deposit-address
   * @returns {Promise<*>}
   */
  getWallets = async (options) => {
    const res = await this.makeRequest({
      endpoint: '/v1/businessAccount/wallets/addresses/deposit',
      method: 'GET',
    }, options);

    console.log('Fetched wallets', res);

    return res ?? [];
  };

  /**
   * https://developers.circle.com/api-reference/circle-mint/account/create-business-deposit-address
   * @returns {Promise<*>}
   */
  createWallet = async ({ currency, chain }, options) => {
    const res = await this.makeRequest({
      endpoint: '/v1/businessAccount/wallets/addresses/deposit',
      method: 'POST',
      body: {
        idempotencyKey: uuidv4(),
        currency: currency ?? 'USD',
        chain: chain ?? 'SOL',
      },
    }, options);

    console.log('Created wallet', res);

    return res;
  };

  /**
   * https://developers.circle.com/api-reference/circle-mint/account/list-business-deposits
   * @returns {Promise<void>}
   */
  getDeposits = async (options) => {
    const res = await this.makeRequest({
      endpoint: '/v1/businessAccount/deposits',
      method: 'GET',
    }, options);

    console.log('Fetched deposits', res);

    return res ?? [];
  };

  /**
   * https://developers.circle.com/api-reference/circle-mint/account/list-business-payouts
   * @returns {Promise<void>}
   */
  getBusinessPayouts = async (options) => {
    const res = await this.makeRequest({
      endpoint: '/v1/businessAccount/payouts',
      method: 'GET',
    }, options);

    console.log('Fetched business payouts', res);

    return res ?? [];
  };

  /**
   * https://developers.circle.com/api-reference/circle-mint/account/create-business-payout
   * @returns {Promise<void>}
   */
  createBusinessPayout = async (
    { bankAccountId, amount, currency, ref },
    options = {},
  ) => {
    const res = await this.makeRequest({
      endpoint: '/v1/businessAccount/payouts',
      method: 'POST',
      body: {
        idempotencyKey: uuidv4(),
        destination: {
          type: 'wire',
          id: bankAccountId,
        },
        amount: {
          amount: amount,
          currency: currency,
        },
        customerExternalRef: ref,
      },
    }, options);

    console.log('Added business payout', res);

    return res;
  };

  /**
   * https://developers.circle.com/api-reference/cpn/managed-payments/address-book/list-address-book-recipients
   * @returns {Promise<void>}
   */
  getRecipientAddresses = async (options) => {
    const res = await this.makeRequest({
      endpoint: '/v1/addressBook/recipients',
      method: 'GET',
    }, options);

    console.log('Fetched recipients', res);

    return res ?? [];
  };

  /**
   * https://developers.circle.com/api-reference/cpn/managed-payments/address-book/create-address-book-recipient
   * @returns {Promise<void>}
   */
  addRecipientAddress = async (
    { address, chain, nickname, email, tag, firstName, lastName, businessName },
    options = {},
  ) => {
    const res = await this.makeRequest({
      endpoint: '/v1/addressBook/recipients',
      method: 'POST',
      body: {
        idempotencyKey: uuidv4(),
        addressTag: tag,
        address: address,
        chain: chain,
        metadata: {
          nickname: nickname,
          email: email,
        },
        ...(businessName || (firstName && lastName)) && {
          identity: {
            type: businessName ? 'business' : 'individual',
            firstName, lastName, businessName,
          },
        },
      },
    }, options);

    console.log('Added recipient', res);

    return res;
  };

  /**
   * https://developers.circle.com/api-reference/cpn/managed-payments/address-book/delete-address-book-recipient
   * @returns {Promise<void>}
   */
  deleteRecipient = async (
    { id },
    options = {},
  ) => {
    const res = await this.makeRequest({
      endpoint: `/v1/addressBook/recipients/${id}`,
      method: 'DELETE',
    }, options);

    console.log('Deleted recipient', res);

    return res;
  };

  /**
   * https://developers.circle.com/api-reference/circle-mint/account/list-business-transfers
   * @returns {Promise<*>}
   */
  getTransfers = async (options) => {
    const res = await this.makeRequest({
      endpoint: '/v1/businessAccount/transfers',
      method: 'GET',
    }, options);

    console.log('Fetched transfers', res);

    return res ?? [];
  };

  /**
   * https://developers.circle.com/api-reference/circle-mint/account/create-business-transfer
   * @returns {Promise<void>}
   */
  createTransfer = async (
    { addressId, amount, currency, ref },
    options = {},
  ) => {
    const res = await this.makeRequest({
      endpoint: '/v1/businessAccount/transfers',
      method: 'POST',
      body: {
        idempotencyKey: uuidv4(),
        destination: {
          type: 'verified_blockchain',
          addressId: addressId,
        },
        amount: {
          amount: amount,
          currency: currency,
        },
        customerExternalRef: ref,
      },
    }, options);

    console.log('Created transfer', res);

    return res;
  };

  /**
   * https://developers.circle.com/api-reference/cpn/managed-payments/payouts/list-payouts
   * @returns {Promise<*>}
   */
  getPayouts = async (options) => {
    const res = await this.makeRequest({
      endpoint: '/v1/payouts',
      method: 'GET',
    }, options);

    console.log('Fetched payouts', res);

    return res ?? [];
  };

  /**
   * https://developers.circle.com/api-reference/cpn/managed-payments/payouts/get-payout
   * @returns {Promise<*>}
   */
  getPayout = async (
    { payoutId },
    options = {}
  ) => {
    const res = await this.makeRequest({
      endpoint: `/v1/payouts/${payoutId}`,
      method: 'GET',
    }, options);

    console.log('Fetched payout', res);

    return res;
  };

  /**
   * https://developers.circle.com/api-reference/cpn/managed-payments/payouts/create-payout
   * @returns {Promise<*>}
   */
  createPayout = async (
    { recipientId, purpose, amount, currency },
    options = {},
  ) => {
    const res = await this.makeRequest({
      endpoint: '/v1/payouts',
      method: 'POST',
      body: {
        idempotencyKey: uuidv4(),
        destination: {
          type: 'address_book',
          id: recipientId,
        },
        amount: {
          amount, currency,
        },
        purposeOfTransfer: purpose,
      },
    }, options);

    console.log('Created payout', res);

    return res;
  };

  /**
   * https://developers.circle.com/api-reference/cpn/managed-payments/payment-intents/list-payment-intents
   * @returns {Promise<*>}
   */
  getPayins = async (options) => {
    const res = await this.makeRequest({
      endpoint: '/v1/paymentIntents',
      method: 'GET',
    }, options);

    console.log('Fetched payins', res);

    return res.map(t => {
      const lastStatus = t.timeline.reduce((a, b) => a.time > b.time ? a : b, t.timeline[0]);
      const isExpired = lastStatus?.status === 'expired';
      return {
        ...t,
        status: lastStatus?.status,
        isExpired,
      };
    }) ?? [];
  };

  /**
   * https://developers.circle.com/api-reference/cpn/managed-payments/payment-intents/get-payment-intent
   * @returns {Promise<void>}
   */
  getPayinDetails = async (
    { id },
    options = {},
  ) => {
    const res = await this.makeRequest({
      endpoint: `/v1/paymentIntents/${id}`,
      method: 'GET',
    }, options);

    console.log('Fetched payin details', res);

    return res;
  };

  /**
   * https://developers.circle.com/api-reference/cpn/managed-payments/payment-intents/create-payment-intent
   * @returns {Promise<*>}
   */
  createPayin = async (
    { currency, settlementCurrency, chain },
    options = {},
  ) => {
    const res = await this.makeRequest({
      endpoint: '/v1/paymentIntents',
      method: 'POST',
      body: {
        idempotencyKey: uuidv4(),
        currency: currency,
        settlementCurrency: settlementCurrency,
        paymentMethods: [{
          type: 'blockchain',
          chain: chain,
        }],
        type: 'continuous',
      },
    }, options);

    console.log('Created payin', res);

    return res;
  };

  /**
   * https://developers.circle.com/api-reference/cpn/managed-payments/payment-intents/expire-payment-intent
   * @returns {Promise<void>}
   */
  expirePayin = async (
    { id },
    options = {},
  ) => {
    const res = await this.makeRequest({
      endpoint: `/v1/paymentIntents/${id}/expire`,
      method: 'POST',
    }, options);

    console.log('Deleted payin', res);

    return res;
  };

  /**
   * https://developers.circle.com/api-reference/wallets/common/get-subscriptions
   * @returns {Promise<*>}
   */
  getSubscriptions = async (options) => {
    const res = await this.makeRequest({
      endpoint: '/v2/notifications/subscriptions',
      method: 'GET',
    }, options);

    console.log('Fetched subscriptions', res);

    return res ?? [];
  };

  /**
   * https://developers.circle.com/api-reference/webhook-endpoints#v2-notifications
   * @returns {Promise<*>}
   */
  createSubscription = async (
    { endpoint, notificationTypes },
    options = {},
  ) => {
    const res = await this.makeRequest({
      endpoint: '/v2/notifications/subscriptions',
      method: 'POST',
      body: {
        endpoint: endpoint,
        notificationTypes: notificationTypes,
      },
    }, options);

    console.log('Created subscription', res);

    return res;
  };

  /**
   * https://developers.circle.com/api-reference/wallets/common/delete-subscription
   * @returns {Promise<void>}
   */
  deleteSubscription = async (
    { id },
    options = {},
  ) => {
    const res = await this.makeRequest({
      endpoint: `/v2/notifications/subscriptions/${id}`,
      method: 'DELETE',
    }, options);

    console.log('Deleted subscription', res);

    return res;
  };
}

export class CachedCircleConnector extends CircleConnector {
  constructor(apiKey, storageManager) {
    super(apiKey);
    this.storageManager = storageManager;
    this.ttlMs = 3_600_000; // 1 hour
  }

  relatedResourceMap = {
    '/v1/businessAccount/banks/wires':
      ['/v1/businessAccount/banks/wires'],
    '/v1/mocks/payments/wire':
      ['/v1/businessAccount/balances', '/v1/businessAccount/deposits'],
    '/v1/businessAccount/wallets/addresses/deposit':
      ['/v1/businessAccount/wallets/addresses/deposit'],
    '/v1/businessAccount/payouts': ['/v1/businessAccount/payouts', '/v1/businessAccount/balances'],
    '/v1/addressBook/recipients': ['/v1/addressBook/recipients'],
    '/v1/businessAccount/transfers': ['/v1/businessAccount/transfers', '/v1/businessAccount/balances'],
    '/v1/payouts': ['/v1/payouts', '/v1/businessAccount/balances'],
    '/v1/paymentIntents': ['/v1/paymentIntents'],
    '/v2/notifications/subscriptions': ['/v2/notifications/subscriptions'],

  };

  /**
   * Override makeRequest to add caching logic for GET requests. Cache is keyed by method + endpoint + sorted query params.
   * Cache entries are invalidated after ttlMs.
   *
   * Cache control is passed via the options parameter:
   * - cache: 'skip' - skip cache even if it exists
   * - cache: 'stale' - return cached value even if it's stale
   * - cache: 'only' - only return cached value, never make a network request
   *
   * The default cache behavior is to return cached value if it's fresh, otherwise make a network request and update the cache.
   * @param params {{ endpoint: string, method: string, queryParams: object, body: object }}
   * @param options {{ cache: 'skip'|'stale'|'only' }}
   * @returns {Promise<*|null>}
   */
  makeRequest = async (params, options = {}) => {
    const key = `${params.method} ${params.endpoint}${queryParamsObjectToString(params.queryParams)}`;
    const isGetRequest = params.method.toUpperCase() === 'GET';

    if (isGetRequest && options.cache !== 'skip') {
      const cached = this._getCached(key);

      if (cached) {
        console.log(`Cache hit for ${key}`);

        if (options.cache === 'stale'
          || !cached.timestamp
          || (Date.now() - cached.timestamp < this.ttlMs)) {
          console.log(`Cache valid for ${key} or stale cache allowed, returning cached value...`, cached);

          return cached.data;
        }

        console.log(`Cache expired for ${key}`);

        this._invalidate(key);

        return null;
      }

      console.log(`Cache miss for ${key}`);
    } else {
      console.log(`Cache skipped for ${key} and method ${params.method}`);
    }

    if (isGetRequest && options.cache === 'only') {
      console.log(`Cache only requested for ${key} and method ${params.method} but no cache entry found`);

      return null;
    }

    const data = await super.makeRequest(params, options);

    this._setCache(key, data);

    if (['POST', 'DELETE'].includes(params.method.toUpperCase())) {
      const relatedEndpoints = this._findRelatedEndpoints(params.endpoint);

      relatedEndpoints.forEach(relatedEndpoint => {
        const relatedKeyPrefix = `GET ${relatedEndpoint}`;
        const cache = this.storageManager.get();

        Object.keys(cache)
          .filter(k => k.startsWith(relatedKeyPrefix))
          .forEach(k => this._invalidate(k));
      });
    }

    return data;
  };

  _findRelatedEndpoints(endpoint) {
    // Exact match first
    if (this.relatedResourceMap[endpoint]) {
      return this.relatedResourceMap[endpoint];
    }
    // Prefix match for dynamic endpoints (e.g. /v1/addressBook/recipients/abc123 → /v1/addressBook/recipients)
    for (const [mapKey, related] of Object.entries(this.relatedResourceMap)) {
      if (endpoint.startsWith(mapKey + '/')) {
        return related;
      }
    }
    return [];
  }

  _getCached(key) {
    const cache = this.storageManager.get() ?? {};

    const entry = cache[key];

    if (!entry) {
      return null;
    }

    return entry;
  }

  _setCache(key, data) {
    const cache = this.storageManager.get() ?? {};

    cache[key] = { data, timestamp: Date.now() };

    this.storageManager.set(cache);
  }

  _invalidate(key) {
    const cache = this.storageManager.get() ?? {};

    delete cache[key];

    this.storageManager.set(cache);
  }
}
