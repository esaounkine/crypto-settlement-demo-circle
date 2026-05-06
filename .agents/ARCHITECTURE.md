# Architecture

## Overview

The domain is described in `DOMAIN.md`. This document describes how the code is organized to implement that domain, and the key technical decisions behind it.

This is a React application, built with Vite. The code is organized in a layered architecture. The code aims at reusability and isolation of concerns.

## Layers

```
┌─────────────────────────────────────────────┐
│  Pages (Main.jsx)                            │  ← Top-level layout, settings, connector init
├─────────────────────────────────────────────┤
│  Containers (Liquidity, Transfers, Payins)  │  ← State management, API orchestration
├─────────────────────────────────────────────┤
│  Components (Balance, Wallet, Deposit, ...) │  ← Presentational UI, forms
├─────────────────────────────────────────────┤
│  Connectors (CircleConnector, StorageManager)│ ← API clients, persistence
└─────────────────────────────────────────────┘
```

### Pages
- `Main.jsx` — The main page. Initializes `CircleConnector` with the API key from persisted settings. Renders the logo, API key input, and all container sections.

### Containers
- **Liquidity** — Manages balances, wallets, bank accounts, deposits, and withdrawals (business account operations)
- **Transfers** — Manages recipient addresses and on-chain transfers
- **Payins** — Manages payment intents for receiving crypto payments
- **Settings (ApiKeyInput)** — Captures and persists the Circle sandbox API key

### Components
Presentational components, each in their own folder with co-located CSS Module:
- `Balance` — Displays a currency balance
- `Wallet` — Displays a blockchain wallet address
- `BankAccount` — Displays a linked bank account with deposit actions
- `Deposit` / `Withdrawal` — Displays transaction records
- `Recipient` — Displays an address book entry
- `Payin` / `Payout` — Displays payment records
- `Container` / `Group` — Layout wrappers for titled, collapsible sections
- `ChainSelect` / `Dropdown` — Reusable form controls
- `Logo` — Main branding

### Connectors

- **CircleConnector** — Stateless API client class. Takes an API key at construction. Each method maps 1:1 to a Circle REST endpoint. All calls go to `api-sandbox.circle.com`.
- **StorageManager** — Generic `localStorage` wrapper with a React `useState()` hook that auto-persists. `SettingsStorageManager` is a subclass with a fixed storage key.

## Dependencies

1. The dependencies (as variables) are injected into the dependent components/containers
2. The individual components manage in isolation their domain of responsibility
3. Ultimately, the persistence layer provides a way to store and recover state

## Key Technical Decisions

- **No backend** — All API calls go directly from the browser to Circle's sandbox API (CORS-friendly in sandbox)
- **No heavy routing** — There might be isolated pages; their states are communicated via the local storage
- **No global state** — Each container manages its own state independently
- **CSS Modules** — Scoped styles prevent class name collisions; Pico CSS provides the design baseline; global overrides can be injected via `public/css/overrides.css`
- **No heavy dependencies** - For trivial implementations we rely on writing the code or leveraging the standard technologies

