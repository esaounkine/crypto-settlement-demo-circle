# Domain Rules & Business Logic

## Domain: Crypto Settlement via Circle

This application demonstrates the use of crypto transfer between accounts. It lets users manage liquidity (balances, wallets, bank accounts, deposits, withdrawals), transfers to blockchain recipients, and payment intents (payins).
There are two roles that the user can assume: Bank 1 and Bank 2. Each role has identical features represented by UI sections: liquidity management, transfers, and payins. The user can switch between the two roles using a toggle in the settings section. Each role has its own separate business account in Circle's sandbox environment, with its own API key, balances, wallets, etc. This allows the user to simulate transfers between two distinct entities (e.g., two banks) within the same app.

## Key Concepts

### Business Account
The Circle business account is the central hub. It holds fiat balances and connects to both the banking system and blockchain networks.

### Liquidity Management
- **Balances** — The business account's available funds, denominated in fiat currencies (USD, EUR, etc.)
- **Wallets** — Blockchain deposit addresses owned by the business account. Each wallet is specific to a chain (SOL, ETH, AVAX, etc.) and currency
- **Bank Accounts** — Linked wire-transfer-capable bank accounts used for fiat on/off-ramp
- **Deposits** — Inbound funds to the business account (from bank wires or blockchain)
- **Withdrawals (Business Payouts)** — Outbound fiat transfers from the business account to a linked bank account

### Transfers
- **Recipient Addresses** — Verified blockchain addresses in the address book. Must be added before sending funds
- **Transfers** — On-chain movements of funds from the business account to a verified recipient address

### Payins (Payment Intents)
- **Payment Intent** — A request to receive crypto payment. Generates a blockchain address that a payer can send funds to
- **Settlement Currency** — The currency the business wants to receive (may differ from the payment currency)
- **Continuous type** — The payment intent stays open for ongoing payments

### Payouts
- **Payouts** — Outbound crypto transfers from Circle to an address book recipient, with a stated purpose of transfer

## Circle API Specifics

- **Environment**: Sandbox only (`api-sandbox.circle.com`) — this is a demo app
- **Authentication**: Bearer token (API key) in the `Authorization` header
- **Idempotency**: Every POST request must include an `idempotencyKey` (UUIDv4) to prevent duplicate operations — this is critical for financial safety
- **Response format**: Circle wraps all responses in `{ data: ... }` — the connector unwraps this automatically
- **Mock endpoints**: The sandbox provides mock endpoints (e.g., `/v1/mocks/payments/wire`) to simulate external events like incoming wire payments

## Supported Chains

<!-- Update this list as you add support for more chains -->
- SOL (Solana)
- ETH (Ethereum)

## Supported Currencies

- **USD** — US Dollar (primary fiat currency)
- **USDC** — USD Coin (primary stablecoin)
- **EUR** — Euro

## Business Rules

When planning to call an API endpoint, establish what are the requirements -> this will indicate what prerequisites must be met. The rules below describe individual cases where this rule has been applied.

1. A bank account must be linked before fiat deposits or withdrawals can be made
2. A wallet must be created before crypto deposits can be received
3. A recipient must be added to the address book before transfers or payouts can be sent
4. All monetary amounts are represented as strings (not numbers) to avoid floating-point issues
5. Wire instructions must be fetched for a specific bank account before simulating a deposit
6. The mock wire payment endpoint is sandbox-only and should never be exposed in production

