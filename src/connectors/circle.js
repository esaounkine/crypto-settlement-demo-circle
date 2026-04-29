import { v4 as uuidv4 } from 'uuid';

export class CircleConnector {
  apikey = null;

  constructor(apikey) {
    this.apikey = apikey;
  }

  makeRequest = async ({ endpoint, method, queryParams, body }) => {
    const queryString = queryParams
      ? Object.entries(queryParams).map(([key, value]) => `${key}=${value}`).join('&')
      : '';
    const bodyString = JSON.stringify(body);

    const response = await fetch(`https://api-sandbox.circle.com${endpoint}?${queryString}`, {
      body: bodyString,
      method,
      headers: {
        'Authorization': `Bearer ${this.apikey}`,
        'Content-type': 'application/json'
      }
    });

    const result = await response.json();

    return result.data;
  };

  /**
   * https://developers.circle.com/api-reference/circle-mint/account/list-business-balances
   * @returns {Promise<*>}
   */
  getBalances = async () => {
    const res = await this.makeRequest({
      endpoint: '/v1/businessAccount/balances',
      method: 'GET',
    });

    console.log('Fetched balances', res);

    return res;
  };

  /**
   * https://developers.circle.com/api-reference/circle-mint/account/list-business-wire-accounts
   * @returns {Promise<void>}
   */
  getBankAccounts = async () => {
    const res = await this.makeRequest({
      endpoint: '/v1/businessAccount/banks/wires',
      method: 'GET'
    });

    console.log('Fetched wire bank accounts', res);

    return res;
  };

  /**
   * https://developers.circle.com/api-reference/circle-mint/account/create-business-wire-account
   * @returns {Promise<void>}
   */
  linkBankAccount = async ({ accountNumber, routingNumber }) => {
    const res = await this.makeRequest({
      endpoint: '/v1/businessAccount/banks/wires',
      method: 'POST',
      body: {
        idempotencyKey: uuidv4(),
        accountNumber: accountNumber ?? '12340010',
        routingNumber: routingNumber ?? '121000248',
        billingDetails: {
          name: 'Satoshi Nakamoto',
          city: 'Boston',
          country: 'US',
          line1: '100 Money Street',
          postalCode: '01234',
          line2: 'Suite 1',
          district: 'MA'
        },
        bankAddress: {
          country: 'US',
          bankName: 'SAN FRANCISCO',
          city: 'SAN FRANCISCO',
          line1: '100 Money Street',
          line2: 'Suite 1',
          district: 'CA'
        }
      }
    });

    console.log('Created wire bank account', res);

    return res;
  };

  /**
   * https://developers.circle.com/circle-mint/quickstart-deposit-via-funds-transfer#3-get-wire-instructions
   * @returns {Promise<void>}
   */
  getWireInstructions = async ({
    bankAccountId, currency
  }) => {
    const res = await this.makeRequest({
      endpoint: `/v1/businessAccount/banks/wires/${bankAccountId}/instructions`,
      method: 'GET',
      queryParams: {
        currency: currency,
      },
    });

    console.log('Fetched wire instructions', res);

    return res;
  };

  /**
   * https://developers.circle.com/api-reference/circle-mint/account/create-mock-wire-payment
   * @returns {Promise<void>}
   */
  mockWirePayment = async ({
    trackingRef, amount, currency, accountNumber, memo
  }) => {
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
          accountNumber: accountNumber
        },
        ...memo && { memo: memo }
      }
    });

    console.log('Mocked wire payment', res);

    return res;
  };

  /**
   * https://developers.circle.com/api-reference/circle-mint/account/get-business-deposit-address
   * @returns {Promise<*>}
   */
  getWallets = async () => {
    const res = await this.makeRequest({
      endpoint: '/v1/businessAccount/wallets/addresses/deposit',
      method: 'GET'
    });

    console.log('Fetched wallets', res);

    return res;
  };

  /**
   * https://developers.circle.com/api-reference/circle-mint/account/create-business-deposit-address
   * @param param0
   * @param param0.currency
   * @param param0.chain
   * @returns {Promise<*>}
   */
  createWallet = async ({ currency, chain }) => {
    const res = await this.makeRequest({
      endpoint: '/v1/businessAccount/wallets/addresses/deposit',
      method: 'POST',
      body: {
        idempotencyKey: uuidv4(),
        currency: currency ?? 'USD',
        chain: chain ?? 'SOL'
      }
    });

    console.log('Created wallet', res);

    return res;
  };

  /**
   * https://developers.circle.com/api-reference/circle-mint/account/list-business-deposits
   * @returns {Promise<void>}
   */
  getDeposits = async () => {
    const res = this.makeRequest({
      endpoint: '/v1/businessAccount/deposits',
      method: 'GET'
    });

    console.log('Fetched deposits', res);

    return res;
  };

  /**
   * https://developers.circle.com/api-reference/circle-mint/account/list-business-recipient-addresses
   * @returns {Promise<void>}
   */
  getRecipientAddresses = async () => {
    const res = await this.makeRequest({
      endpoint: '/v1/businessAccount/wallets/addresses/recipient',
      method: 'GET'
    });

    console.log('Fetched recipient addresses', res);

    return res;
  };

  /**
   * https://developers.circle.com/api-reference/circle-mint/account/create-business-recipient-address
   * @returns {Promise<void>}
   */
  addRecipientAddress = async ({ address, chain, currency, description, tag, }) => {
    const res = await this.makeRequest({
      endpoint: '/v1/businessAccount/wallets/addresses/recipient',
      method: 'POST',
      body: {
        idempotencyKey: uuidv4(),
        addressTag: tag,
        address: address,
        chain: chain,
        currency: currency,
        description: description,
      }
    });

    console.log('Added recipient address', res);

    return res;
  };

  /**
   * https://developers.circle.com/api-reference/circle-mint/account/list-business-transfers
   * @returns {Promise<*>}
   */
  getTransfers = async () => {
    const res = await this.makeRequest({
      endpoint: '/v1/businessAccount/transfers',
      method: 'GET'
    });

    console.log('Fetched transfers', res);

    return res;
  };

  /**
   * https://developers.circle.com/api-reference/circle-mint/account/create-business-transfer
   * @returns {Promise<void>}
   */
  createTransfer = async ({ addressId, amount, currency, ref }) => {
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
          currency: currency
        },
        customerExternalRef: ref
      }
    });

    console.log('Created transfer', res);

    return res;
  };
}