# FlowCred Network

> **The payment-native vault for digital resources on Stellar.**  
> Creators publish. Humans and AI agents pay USDC to access. No accounts, no middleman, one URL.

[![License: MIT](https://img.shields.io/badge/License-MIT-violet.svg)](./LICENSE)
[![Node.js](https://img.shields.io/badge/Node.js-20%2B-green)](https://nodejs.org)
[![pnpm](https://img.shields.io/badge/pnpm-10%2B-orange)](https://pnpm.io)
[![Stellar](https://img.shields.io/badge/Stellar-Testnet-blue)](https://stellar.org)
[![Built with Soroban](https://img.shields.io/badge/Soroban-Smart%20Contracts-purple)](https://soroban.stellar.org)

---

## Table of Contents

- [Overview](#overview)
- [How It Works](#how-it-works)
- [Tech Stack](#tech-stack)
- [Project Structure](#project-structure)
- [Prerequisites](#prerequisites)
- [Getting Started](#getting-started)
- [Environment Variables](#environment-variables)
- [Development Commands](#development-commands)
- [MCP Server](#mcp-server)
- [Smart Contract](#smart-contract)
- [API Reference](#api-reference)
- [Deployment](#deployment)
- [Roadmap](#roadmap)
- [Contributing](#contributing)
- [License](#license)

---

## Overview

FlowCred Network solves one problem: **there is no native way to monetize digital resources for both human and machine consumers.**

Traditional paywalls require accounts, logins, and subscriptions. That works for humans. It does not work for AI agents — an agent cannot sign up, manage a subscription, or navigate an auth flow. But it can make an HTTP request and sign a blockchain payment. FlowCred makes that enough.

**The flow:**

```
Client requests URL
  → Server returns HTTP 402 + payment details
  → Client signs USDC payment on Stellar
  → Client retries with payment proof
  → Server verifies, delivers resource, USDC sent to creator
```

---

## How It Works

### Payment Flow

1. Any client (browser, script, AI agent) requests a paywalled resource URL
2. Server responds `HTTP 402` with a `PAYMENT-REQUIRED` header containing price, destination wallet, network, and asset contract
3. Client signs a USDC Soroban authorization entry on Stellar testnet
4. Client retries the request with the signed proof attached
5. The facilitator verifies and settles the transaction on-chain
6. Resource is delivered; USDC transfers directly to the creator's wallet

### Content Verification

Before going live, every resource is reviewed by a built-in AI agent (`POST /verify-content`). The agent makes real LLM calls via OpenRouter and charges $0.10 USDC per verification — paid by the creator's wallet through the same payment protocol. Only approved resources appear in the vault.

### On-Chain Registry

Every resource is anchored to the `vault-registry` Soroban smart contract on Stellar testnet. The contract stores resource ID, creator wallet, price, and metadata pointer — transparent and auditable by anyone without trusting the FlowCred API.

---

## Tech Stack

| Layer | Technology |
|---|---|
| **Backend** | Node.js 20+, TypeScript, Express 5 |
| **Blockchain** | Stellar Testnet, USDC via Soroban SAC |
| **Smart Contract** | Rust, Soroban SDK |
| **Database** | Supabase Postgres, Drizzle ORM |
| **Storage** | Supabase Storage |
| **AI Verification** | OpenRouter API (Claude default) |
| **Frontend** | React 18, Vite 6, Tailwind CSS 3 |
| **Wallets** | Freighter, Lobstr (via `@creit.tech/stellar-wallets-kit`) |
| **Agent Access** | MCP server, sponsored Stellar account provisioning |
| **Monorepo** | pnpm workspaces |

---

## Project Structure

```
flowcred/
├── server/                  # Express API, payment middleware, AI verification
│   ├── src/
│   │   ├── routes/          # Resource, publisher, registry, health endpoints
│   │   ├── services/        # Registry client, verification, storage
│   │   └── index.ts         # App entry point
│   ├── drizzle/             # DB migrations
│   ├── scripts/             # Wallet generation, seeding, reconciliation
│   └── .env.example
│
├── web/                     # React frontend
│   └── src/
│       ├── api/             # Typed API client (resources.ts)
│       ├── components/      # Reusable UI components (Nav, WalletButton, modals)
│       ├── hooks/           # useWalletConnection, useAsync, useEditPrice, etc.
│       ├── sections/        # Page sections (Hero, Features, Catalog, FAQ, Footer)
│       └── types/           # Shared TypeScript types
│
├── mcp/                     # MCP server for AI agent access
│   └── src/
│       └── index.ts         # Tool definitions and handlers
│
├── contract/                # Soroban smart contracts (Rust)
│   └── contracts/
│       └── vault-registry/  # On-chain resource registry
│
├── packages/
│   └── registry-client/     # Typed TypeScript client for vault-registry contract
│
├── scripts/                 # Monorepo-level scripts (bindings generation)
├── Makefile                 # Dev workflow shortcuts
└── pnpm-workspace.yaml
```

---

## Prerequisites

| Requirement | Version | Notes |
|---|---|---|
| Node.js | 20+ | Required |
| pnpm | 10+ | `npm install -g pnpm` |
| Supabase project | Free tier | [supabase.com](https://supabase.com) |
| OpenRouter API key | — | [openrouter.ai](https://openrouter.ai) |
| Stellar testnet wallet | — | Generated by `make setup` |
| Rust + Soroban CLI | Latest | Only for contract development |

---

## Getting Started

### 1. Clone and install

```bash
git clone https://github.com/your-org/flowcred.git
cd flowcred
pnpm install
```

### 2. Configure environment

```bash
cp server/.env.example server/.env
```

Fill in the required values — see [Environment Variables](#environment-variables) below.

### 3. First-time setup

```bash
# Run DB migrations and generate a Stellar testnet wallet
make setup
```

Copy the generated wallet keys into `server/.env` (`PAY_TO`, `AGENT_SECRET_KEY`, `REGISTRY_SECRET_KEY`).

### 4. Add USDC trustline

```bash
# After AGENT_SECRET_KEY is set
make setup-usdc
```

Fund the agent wallet with testnet USDC from [faucet.circle.com](https://faucet.circle.com).

### 5. Start development servers

```bash
make dev          # API on :4021 + web app on :5173
```

Or separately:

```bash
make dev-server   # API only
make dev-web      # Frontend only
```

### 6. Seed sample data (optional)

```bash
make seed           # DB only — safe to re-run
make seed ONCHAIN=1 # Also registers resources on Stellar testnet
```

---

## Environment Variables

All variables live in `server/.env`. Copy from `server/.env.example`.

| Variable | Required | Description |
|---|---|---|
| `PORT` | No | Server port (default: `4021`) |
| `BASE_URL` | Yes | Full server URL (e.g. `http://localhost:4021`) |
| `WEB_APP_URL` | Yes | Frontend URL for CORS (e.g. `http://localhost:5173`) |
| `DATABASE_URL` | Yes | Supabase Postgres connection string |
| `SUPABASE_URL` | Yes | Supabase project URL |
| `SUPABASE_SERVICE_KEY` | Yes | Supabase service role key |
| `SUPABASE_STORAGE_BUCKET` | Yes | Storage bucket name (e.g. `resources`) |
| `PAY_TO` | Yes | Platform Stellar wallet address (receives verification fees) |
| `AGENT_SECRET_KEY` | Yes | Agent Stellar secret key (pays for verification) |
| `REGISTRY_SECRET_KEY` | Yes | Registry deployer secret key |
| `VAULT_REGISTRY_CONTRACT_ID` | Yes | Deployed Soroban contract ID |
| `SOROBAN_RPC_URL` | Yes | Soroban RPC endpoint |
| `OPENROUTER_API_KEY` | Yes | OpenRouter key for AI verification |
| `OPENROUTER_MODEL` | No | LLM model (default: `anthropic/claude-sonnet-4`) |
| `FACILITATOR_URL` | No | Payment facilitator (default: `https://www.x402.org/facilitator`) |
| `MAX_FILE_SIZE_MB` | No | Upload limit in MB (default: `50`) |
| `VERIFICATION_PRICE` | No | Verification fee in USDC (default: `0.10`) |

For the frontend, create `web/.env`:

```env
VITE_API_URL=http://localhost:4021
```

---

## Development Commands

| Command | Description |
|---|---|
| `make install` | Install all workspace dependencies |
| `make setup` | First-time setup: install + migrate + generate wallets |
| `make setup-usdc` | Add USDC trustline for `AGENT_SECRET_KEY` |
| `make dev` | Start API and web app concurrently |
| `make dev-server` | Start backend only on `:4021` |
| `make dev-web` | Start frontend only on `:5173` |
| `make seed` | Seed catalog with sample resources |
| `make seed ONCHAIN=1` | Seed + register resources on Stellar testnet |
| `make test` | Run unit tests |
| `pnpm contract:build` | Build Soroban WASM |
| `pnpm contract:test` | Run Soroban contract tests |
| `pnpm contract:bindings` | Regenerate TypeScript bindings from deployed contract |
| `pnpm reconcile` | Detect drift between DB and on-chain registry |

---

## MCP Server

FlowCred Network ships an MCP (Model Context Protocol) server that lets AI systems — Claude, Codex, or any MCP-enabled client — interact with the vault through natural language.

### Setup

```bash
cd mcp
pnpm install
pnpm build
```

### Register with your AI client

```bash
# Claude Code
claude mcp add flowcred node /path/to/flowcred/mcp/dist/index.js

# Codex
codex mcp add flowcred -- node /path/to/flowcred/mcp/dist/index.js
```

### Available Tools

| Tool | Description |
|---|---|
| `flowcred_setup_wallet` | Create a sponsored Stellar wallet for the agent |
| `flowcred_wallet_info` | Check wallet address and USDC balance |
| `flowcred_browse` | List available resources in the vault |
| `flowcred_preview` | Get details and price for a specific resource |
| `flowcred_register` | Register as a publisher |
| `flowcred_publish` | Publish a resource and pay for AI verification |
| `flowcred_buy` | Pay USDC and receive a resource |
| `flowcred_agent_status` | Check the verification agent's activity and earnings |
| `flowcred_registry_info` | Return on-chain vault-registry contract details |
| `flowcred_tx_status` | Look up a Stellar transaction by hash |

### Agent-to-Agent Flow

An AI agent can autonomously: create a wallet → register as a publisher → publish a resource (paying verification fee) → another agent discovers and buys it. The full agent-to-agent economy runs without human involvement.

---

## Smart Contract

The `vault-registry` Soroban contract is the on-chain source of truth for all resources.

### Current Testnet Deployment

| Field | Value |
|---|---|
| Contract ID | `CDQKUIADLO5S5WEHEUTTXX2M45WAHVRU2PBEBD6ZGDKMOP5A72FJ3OD4` |
| Network | Stellar Testnet |
| Soroban RPC | `https://soroban-testnet.stellar.org` |
| Explorer | [stellar.expert](https://stellar.expert/explorer/testnet/contract/CDQKUIADLO5S5WEHEUTTXX2M45WAHVRU2PBEBD6ZGDKMOP5A72FJ3OD4) |

See [`contract/README.md`](./contract/README.md) for the full contract interface, build, and deploy instructions.

---

## API Reference

### Resources

```
GET    /resources              List all resources (supports filters)
GET    /resources/:id          Get a single resource
POST   /resources              Create and publish a resource
GET    /resources/:id/register/prepare   Prepare on-chain registration tx
POST   /resources/:id/register           Submit signed registration tx
POST   /resources/:id/price/prepare      Prepare price update tx
POST   /resources/:id/price              Submit signed price update
POST   /resources/:id/ownership/prepare  Prepare ownership transfer tx
POST   /resources/:id/ownership          Submit signed ownership transfer
```

### Publishers

```
POST   /publishers             Register as a publisher
GET    /publishers/me/resources   List your resources (requires x-api-key)
```

### Registry

```
GET    /registry/status        On-chain registry stats (resource count)
```

### Content Verification

```
POST   /verify-content         AI verification endpoint (paywall: $0.10 USDC)
```

### Health

```
GET    /health                 Liveness check
```

---

## Deployment

See [`docs/deployment-runbook.md`](./docs/deployment-runbook.md) for the full step-by-step guide to deploy the stack — contract, server, frontend, and MCP — to a new Stellar network.

Quick reference:

```bash
# 1. Deploy the Soroban contract
stellar contract deploy \
  --wasm contract/target/wasm32v1-none/release/vault_registry.wasm \
  --source deployer \
  --network testnet

# 2. Build and deploy server (Render / Railway / Fly.io)
pnpm build:server

# 3. Build and deploy frontend (Vercel / Netlify / Cloudflare Pages)
pnpm --filter @flowcred/web build
```

---

## Roadmap

- [ ] Search and filtering on the catalog
- [ ] Time-limited leases (access window vs per-request)
- [ ] Refund mechanism via escrow contract
- [ ] Rate limiting per wallet
- [ ] Mainnet deployment
- [ ] Multi-asset payment support
- [ ] Creator analytics dashboard
- [ ] Resource categories and tagging

---

## Contributing

1. Fork the repo
2. Create a feature branch: `git checkout -b feat/your-feature`
3. Commit your changes: `git commit -m 'feat: add your feature'`
4. Push and open a pull request

Please read [`CONTRIBUTING.md`](./CONTRIBUTING.md) before submitting.

---

## License

[MIT](./LICENSE) © 2026 FlowCred Network
