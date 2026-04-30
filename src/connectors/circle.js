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
    const res = await this.makeRequest({
      endpoint: '/v1/businessAccount/deposits',
      method: 'GET'
    });

    console.log('Fetched deposits', res);

    return res;
  };

  /**
   * https://developers.circle.com/api-reference/circle-mint/account/list-business-payouts
   * @returns {Promise<void>}
   */
  getBusinessPayouts = async () => {
    const res = await this.makeRequest({
      endpoint: '/v1/businessAccount/payouts',
      method: 'GET',
    });

    console.log('Fetched business payouts', res);

    return res;
  };

  /**
   * https://developers.circle.com/api-reference/circle-mint/account/create-business-payout
   * @returns {Promise<void>}
   */
  createBusinessPayout = async ({ bankAccountId, amount, currency, ref }) => {
    const res = await this.makeRequest({
      endpoint: '/v1/businessAccount/payouts',
      method: 'POST',
      body: {
        idempotencyKey: uuidv4(),
        destination: {
          type: 'wire',
          id: bankAccountId
        },
        amount: {
          amount: amount,
          currency: currency
        },
        customerExternalRef: ref
      }
    });

    console.log('Added business payout', res);

    return res;
  };

  /**
   * https://developers.circle.com/api-reference/cpn/managed-payments/address-book/list-address-book-recipients
   * @returns {Promise<void>}
   */
  getRecipientAddresses = async () => {
    const res = await this.makeRequest({
      endpoint: '/v1/addressBook/recipients',
      method: 'GET'
    });

    console.log('Fetched recipients', res);

    return res;
  };

  /**
   * https://developers.circle.com/api-reference/cpn/managed-payments/address-book/create-address-book-recipient
   * @returns {Promise<void>}
   */
  addRecipientAddress = async ({ address, chain, nickname, email, tag, firstName, lastName, businessName }) => {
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
            firstName, lastName, businessName
          }
        }
      }
    });

    console.log('Added recipient', res);

    return res;
  };

  /**
   * https://developers.circle.com/api-reference/cpn/managed-payments/address-book/delete-address-book-recipient
   * @returns {Promise<void>}
   */
  deleteRecipient = async ({ id }) => {
    const res = await this.makeRequest({
      endpoint: `/v1/addressBook/recipients/${id}`,
      method: 'DELETE'
    });

    console.log('Deleted recipient', res);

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

  /**
   * https://developers.circle.com/api-reference/cpn/managed-payments/payouts/list-payouts
   * @returns {Promise<*>}
   */
  getPayouts = async () => {
    const res = await this.makeRequest({
      endpoint: '/v1/payouts',
      method: 'GET'
    });

    console.log('Fetched payouts', res);

    return res;
  };

  /**
   * https://developers.circle.com/api-reference/cpn/managed-payments/payouts/create-payout
   * @returns {Promise<*>}
   */
  createPayout = async ({ recipientId, purpose, amount, currency }) => {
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
          amount, currency
        },
        purposeOfTransfer: purpose
      }
    });

    console.log('Created payout', res);

    return res;
  };

  /**
   * https://developers.circle.com/api-reference/cpn/managed-payments/payment-intents/list-payment-intents
   * @returns {Promise<*>}
   */
  getPayins = async () => {
    const res = await this.makeRequest({
      endpoint: '/v1/paymentIntents',
      method: 'GET'
    });

    console.log('Fetched payins', res);

    return res;
  };

  /**
   * https://developers.circle.com/api-reference/cpn/managed-payments/payment-intents/get-payment-intent
   * @returns {Promise<void>}
   */
  getPayinDetails = async ({ id }) => {
    const res = await this.makeRequest({
      endpoint: `/v1/paymentIntents/${id}`,
      method: 'GET'
    });

    console.log('Fetched payin details', res);

    return res;
  };

  /**
   * https://developers.circle.com/api-reference/cpn/managed-payments/payment-intents/create-payment-intent
   * @returns {Promise<*>}
   */
  createPayin = async ({ currency, settlementCurrency, chain }) => {
    const res = await this.makeRequest({
      endpoint: '/v1/paymentIntents',
      method: 'POST',
      body: {
        idempotencyKey: uuidv4(),
        currency: currency,
        settlementCurrency: settlementCurrency,
        paymentMethods: [{
          type: 'blockchain',
          chain: chain
        }],
        type: 'continuous'
      }
    });

    console.log('Created payin', res);

    return res;
  };
}