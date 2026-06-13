# FlowCred Network — Soroban Contracts

Soroban smart contracts for FlowCred Network, written in Rust.

---

## Contracts

### `vault-registry`

The on-chain source of truth for all vault resources. Anyone can read it directly from the chain without trusting the FlowCred API.

Stores per resource:
- **ID** — cuid2 string matching the server's resource ID
- **Creator** — Stellar wallet address (owner)
- **Price** — `i128` in USDC stroops (7 decimals; `1_000_000` = 0.10 USDC)
- **Metadata** — pointer string: IPFS URI, content hash, or compact JSON anchor (max 512 bytes)
- **Listed** — boolean visibility flag

> Payments do **not** flow through this contract. USDC payments are handled by the server + payment facilitator. The registry is purely for ownership and metadata anchoring.

---

## Contract Interface

| Function | Auth | Description |
|---|---|---|
| `register(creator, id, price, metadata)` | creator | Register a new resource. Errors if `id` exists or `price <= 0`. Listed by default. |
| `set_price(id, new_price)` | creator | Update the resource price. |
| `update_metadata(id, metadata)` | creator | Update the metadata pointer (e.g. new IPFS URI or content hash). |
| `transfer_ownership(id, new_creator)` | creator | Transfer resource to a new owner. |
| `set_listed(id, listed)` | creator | Toggle listing state (`true` = listed, `false` = delisted). |
| `delist(id)` | creator | Convenience wrapper for `set_listed(id, false)`. |
| `list(start, limit) → Vec<Resource>` | — | Paginated slice in insertion order. `start` is 0-based; `limit` capped at 20. |
| `get(id) → Resource` | — | Fetch a resource by ID. Errors `NotFound` if absent. |
| `exists(id) → bool` | — | Check if a resource ID is registered. |
| `count() → u32` | — | Total registered resources. |

**Error types:** `NotFound`, `AlreadyExists`, `Unauthorized`, `InvalidPrice`, `MetadataTooLong`

---

## Testnet Deployment

| Field | Value |
|---|---|
| Contract ID | `CDQKUIADLO5S5WEHEUTTXX2M45WAHVRU2PBEBD6ZGDKMOP5A72FJ3OD4` |
| Wasm Hash | `fa60c0c2086fddf6add8abc7e1b191e1368ed62983f4e967069fc4b4d679c8eb` |
| Deployer | `GDAL5CGX7PU56PS2GJW65JNZSN7VLWI6R7H7E3G2HVS5R6XQQI2NJX34` |
| Network | Stellar Testnet (`Test SDF Network ; September 2015`) |
| Soroban RPC | `https://soroban-testnet.stellar.org` |
| Deployed | 2026-05-27 |
| Explorer | [stellar.expert ↗](https://stellar.expert/explorer/testnet/contract/CDQKUIADLO5S5WEHEUTTXX2M45WAHVRU2PBEBD6ZGDKMOP5A72FJ3OD4) |

Wire `VAULT_REGISTRY_CONTRACT_ID` and `SOROBAN_RPC_URL` into `server/.env` so the backend can read and write the registry.

---

## Development

### Requirements

- Rust (stable)
- [Stellar CLI](https://developers.stellar.org/docs/tools/cli/install-cli)

### Run tests

```bash
cargo test --manifest-path Cargo.toml
```

### Build WASM

```bash
stellar contract build --manifest-path Cargo.toml
# Output: target/wasm32v1-none/release/vault_registry.wasm
```

Or from the repo root:

```bash
pnpm contract:build
```

---

## Deploy to Testnet

```bash
# One-time: create and fund a deployer identity
stellar keys generate deployer --network testnet --fund

# Deploy
stellar contract deploy \
  --wasm target/wasm32v1-none/release/vault_registry.wasm \
  --source deployer \
  --network testnet
```

The command prints the deployed contract ID. Set it as `VAULT_REGISTRY_CONTRACT_ID` in `server/.env`.

### Regenerate TypeScript bindings

After a new deploy, regenerate the typed client from the repo root:

```bash
pnpm contract:bindings
```

Bindings are written to `packages/registry-client/src/generated/`. Commit the result.

---

## Design Notes

**Why no pause mechanism?**  
v1 does not implement admin pause. Creator-scoped writes mean a creator can only modify their own resources. Off-chain operations (delist, server-side access control) provide sufficient safety for the current trust model. See the architecture docs for the full spike decision.

**Why not put payments on-chain?**  
Separating payment from registry keeps the contract simple and gas-efficient. The registry is purely a state store — ownership and price. Payment settlement happens off-chain via the facilitator and is then recorded in the DB. The registry anchors the canonical state anyone can verify independently.

---

## Ideas for Contributors

- Categories or tags per resource
- Optional escrow/refund extension
- Batch registration support
- Event emission for indexers
