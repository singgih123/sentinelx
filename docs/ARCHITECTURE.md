# SentinelX Architecture

## System Overview

SentinelX is a monorepo containing:
- **2 frontend applications** (Next.js 14)
- **1 Python core package** (agent runtime)
- **1 TypeScript SDK** (client library)

## Design Principles

1. **Agent-First** — every feature is an agent, not a static page
2. **Chain-Agnostic** — typed adapters abstract chain differences
3. **Safety-First** — on-chain task protocol gates all mutations
4. **MiMo-Native** — all AI reasoning goes through MiMo V2.5 Pro
5. **Composable** — agents can be combined in swarms

## Data Flow

```
User Input → MiMo Router → Agent Selection → Tool Execution → Protocol Gates → Chain Adapter → Response
```

## Token Consumption Model

The system is designed for high-throughput MiMo usage:
- Each agent call: ~2-5K tokens (input + output)
- Swarm execution (10 agents): ~30-50K tokens
- Daily autonomous scans: ~200M tokens
- Monthly projection: ~6B tokens

## Security Model

- Private keys never leave the protocol executor
- All transactions simulate before broadcast
- Gas price anomaly detection (>2x normal = alert)
- Contract audit before any new interaction
- MEV protection on all swaps
