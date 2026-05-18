<div align="center">

<img src="https://raw.githubusercontent.com/singgih123/sentinelx/main/docs/assets/banner.svg" alt="SentinelX" width="100%" />

# SentinelX

### Autonomous DeFi Intelligence Network

**10 AI Agents · 5 Chains · 20 Features · Powered by MiMo V2.5 Pro**

[![CI](https://github.com/singgih123/sentinelx/actions/workflows/ci.yml/badge.svg)](https://github.com/singgih123/sentinelx/actions/workflows/ci.yml)
[![License: MIT](https://img.shields.io/badge/License-MIT-7afcff.svg)](LICENSE)
[![Powered by MiMo](https://img.shields.io/badge/Powered_by-MiMo_V2.5_Pro-b482ff.svg)](https://platform.xiaomimimo.com)
[![Built for MiMo 100T](https://img.shields.io/badge/Built_for-MiMo_100T-ffd28a.svg)](https://100t.xiaomimimo.com)
[![TypeScript](https://img.shields.io/badge/TypeScript-5.5-blue.svg)](https://www.typescriptlang.org/)
[![Python](https://img.shields.io/badge/Python-3.11-green.svg)](https://python.org)

[**Live Landing**](https://landing-sandy-iota-10.vercel.app) · [**Live Dashboard**](https://dashboard-psi-smoky-61.vercel.app) · [**SDK Docs**](https://github.com/singgih123/sentinelx/tree/main/packages/sdk)

</div>

---

## What is SentinelX?

SentinelX is an **autonomous DeFi intelligence network** — a swarm of 10 specialized AI agents that operate across 5 blockchains to discover alpha, manage risk, optimize yield, and execute transactions safely.

The core thesis: every DeFi task that today requires juggling multiple tabs, dashboards, and tools collapses into **one agent swarm** that reasons over on-chain data, social signals, and market structure simultaneously.

Every AI surface in SentinelX is powered by **MiMo V2.5 Pro**.

---

## Highlights

- **10 Autonomous Agents** — each a specialist, together covering the entire DeFi surface
- **5 Chains** — Ethereum, Base, Solana, Arbitrum, BSC with typed adapters
- **20 Live Features** — all streaming, all open source
- **Agent Marketplace** — discover, deploy, and compose agent strategies
- **On-Chain Task Protocol** — every state mutation gates on `verify → simulate → broadcast → confirm`
- **MiMo Router** — intelligent model selection based on task complexity
- **TypeScript SDK** — integrate SentinelX into any application
- **Swarm Orchestration** — parallel, sequential, or consensus execution modes

---

## Try It Now

| Surface | URL | Description |
|---|---|---|
| Landing | https://landing-sandy-iota-10.vercel.app | Marketing site with live AI terminal |
| Dashboard | https://dashboard-psi-smoky-61.vercel.app | Full operator console (20 features) |
| Alpha Hunter | /alpha | MiMo scores trending tokens across 5 chains |
| Risk Sentinel | /risk | Real-time threat detection & portfolio risk |
| Yield Optimizer | /yield | Best risk-adjusted yields ranked by AI |
| Whale Tracker | /whale | Smart money movements with AI commentary |
| Narrative Map | /narrative | Emerging narratives heat-ranked |
| Contract Auditor | /auditor | Paste any address, MiMo reads it |
| Agent Swarm | /swarm | Orchestrate all 10 agents |
| Portfolio | /portfolio | Cross-chain portfolio management |
| Sentiment Oracle | /sentiment | Market psychology quantified |
| Terminal | /terminal | Direct agent commands in plain English |

---

## The 10 Agents

| Agent | Role | Chains |
|---|---|---|
| **Alpha Hunter** | Discovers early-stage token opportunities | All 5 |
| **Risk Sentinel** | Real-time threat detection & risk scoring | All 5 |
| **Yield Optimizer** | Finds best risk-adjusted yield strategies | ETH, Base, ARB |
| **MEV Guardian** | Protects transactions from sandwich/frontrunning | ETH, Base, SOL |
| **Narrative Tracker** | Identifies emerging narratives before consensus | All 5 |
| **Whale Stalker** | Tracks smart money movements & accumulation | All 5 |
| **Portfolio Rebalancer** | Automated cross-chain portfolio management | All 5 |
| **Contract Auditor** | AI-powered smart contract security analysis | ETH, Base, ARB, BSC |
| **Liquidity Sniper** | Detects new liquidity & executes safe entries | ETH, Base, SOL |
| **Sentiment Oracle** | Quantifies market sentiment from all sources | All 5 |

---

## Architecture

```
sentinelx/
├── apps/
│   ├── landing/          # Marketing site (Next.js 14, Tailwind, Framer Motion)
│   └── dashboard/        # Operator console (Next.js 14, App Router, Recharts)
├── packages/
│   ├── core/             # Agent runtime (Python)
│   │   ├── agents/       # 10 specialized agents
│   │   ├── router/       # MiMo model router + fallback chain
│   │   ├── adapters/     # EVM, Solana, DexScreener, DefiLlama
│   │   ├── protocol/     # On-chain task protocol (verify/simulate/broadcast/confirm)
│   │   ├── marketplace/  # Agent registry & discovery
│   │   └── sinks/        # Telegram, Discord, Webhook notifications
│   ├── sdk/              # TypeScript SDK for integration
│   └── config/           # Shared configuration
├── docs/                 # Documentation & assets
└── .github/workflows/    # CI/CD pipeline
```

### The Agent Loop

```
                ┌──────────────────┐
                │   1. Intent      │  User speaks plain English
                └────────┬─────────┘
                         ▼
                ┌──────────────────┐
                │   2. MiMo Router │  Selects optimal model variant
                └────────┬─────────┘
                         ▼
                ┌──────────────────┐
                │   3. Agent Swarm │  Routes to specialist agent(s)
                └────────┬─────────┘
                         ▼
                ┌──────────────────┐
                │   4. Adapters    │  Chain-specific typed operations
                └────────┬─────────┘
                         ▼
                ┌──────────────────┐
                │   5. Protocol    │  verify → simulate → broadcast → confirm
                └────────┬─────────┘
                         ▼
                ┌──────────────────┐
                │   6. Sinks       │  Telegram, Discord, Dashboard, Webhook
                └──────────────────┘
```

### Swarm Orchestration Modes

| Mode | Description | Use Case |
|---|---|---|
| **Parallel** | All agents run simultaneously | Broad market scan |
| **Sequential** | Output of agent N feeds agent N+1 | Deep analysis pipeline |
| **Consensus** | Multiple agents vote, MiMo synthesizes | High-stakes decisions |

---

## MiMo Integration

SentinelX consumes **~200M tokens/day** across all agent operations:

| Component | Model | Tokens/Day | Purpose |
|---|---|---|---|
| Agent Swarm | MiMo V2.5 Pro | ~120M | Core reasoning & analysis |
| MiMo Router | MiMo V2.5 Pro | ~15M | Task routing & complexity scoring |
| Contract Auditor | MiMo V2.5 Pro | ~30M | Deep code analysis |
| Sentiment Oracle | MiMo V2.5 Pro | ~25M | NLP on social data |
| Consensus Engine | MiMo V2.5 Pro | ~10M | Multi-agent synthesis |

**Total: ~200M tokens/day (~6B tokens/month)**

---

## Quick Start

### Prerequisites

- Node.js 20+
- Python 3.11+
- MiMo API key ([get one here](https://platform.xiaomimimo.com))

### Installation

```bash
# Clone
git clone https://github.com/singgih123/sentinelx.git
cd sentinelx

# Install dependencies
npm install

# Set up environment
cp .env.example .env
# Edit .env with your MiMo API key and chain RPCs

# Run development
npm run dev
```

### Using the SDK

```typescript
import { SentinelXClient, AgentSwarm } from '@sentinelx/sdk';

const client = new SentinelXClient({
  apiKey: process.env.MIMO_API_KEY!,
  chains: ['ethereum', 'base', 'solana', 'arbitrum', 'bsc'],
});

// Run a single agent
const alpha = await client.runAgent({
  agent: 'alpha-hunter',
  task: 'Find high-potential tokens on Base launched in the last 6 hours',
  chain: 'base',
});

console.log(alpha.output);
// → Found 3 tokens: NEURAL (score: 94), VIRTUAL (82), MORPHO (78)

// Run agent swarm in consensus mode
const swarm = new AgentSwarm({ apiKey: process.env.MIMO_API_KEY! });
const result = await swarm.execute(
  'Should I buy NEURAL token on Base?',
  { agents: ['alpha-hunter', 'risk-sentinel', 'contract-auditor'], strategy: 'consensus' }
);

console.log(result.consensus);
// → Consensus (3/3 agents): BUY with caution. Score 87/100. Risk: medium (no timelock).
```

### Using the Python Core

```python
import asyncio
from packages.core.agents import AlphaHunterAgent, RiskSentinelAgent
from packages.core.router import MiMoRouter

async def main():
    router = MiMoRouter()
    alpha = AlphaHunterAgent()
    risk = RiskSentinelAgent()

    # Discover alpha
    signals = await alpha.execute("Scan Base for new tokens with whale accumulation")
    
    # Assess risk
    assessment = await risk.execute(f"Assess risk for: {signals}")
    
    print(f"Alpha: {signals}")
    print(f"Risk: {assessment}")

asyncio.run(main())
```

---

## 20 Features

1. **Multi-Agent Swarm Orchestration** — parallel, sequential, consensus modes
2. **Cross-Chain Portfolio Tracking** — unified view across 5 chains
3. **Real-Time Alpha Signals** — early token discovery with confidence scores
4. **MEV Protection** — Flashbots (ETH) + Jito (SOL) + private RPCs
5. **AI Contract Auditing** — instant security analysis of any contract
6. **Whale Movement Alerts** — smart money tracking with AI commentary
7. **Narrative Heat Mapping** — emerging trends ranked by momentum
8. **Yield Strategy Builder** — risk-adjusted yield optimization
9. **Liquidity Event Detection** — new pair monitoring + safe entry
10. **Sentiment Divergence Alerts** — price vs sentiment mismatch detection
11. **On-Chain Task Protocol** — safety gates on all mutations
12. **Agent Marketplace** — discover and compose agent strategies
13. **Consensus Decision Engine** — multi-agent voting for high-stakes
14. **Risk Score Dashboard** — real-time portfolio risk visualization
15. **Auto-Rebalancing Engine** — threshold/time/signal-based rebalancing
16. **Private Transaction Routing** — MEV-protected execution
17. **Multi-Sink Notifications** — Telegram, Discord, Webhook, Email
18. **Strategy Backtesting** — historical performance simulation
19. **Token Launch Scanner** — factory contract monitoring
20. **DeFi Position Monitor** — health factor & liquidation alerts

---

## On-Chain Task Protocol

Every transaction goes through a strict safety pipeline:

```
VERIFY → SIMULATE → BROADCAST → CONFIRM
```

1. **Verify** — validate addresses, check contract safety, confirm chain ID
2. **Simulate** — estimate gas, dry-run execution, check for reverts
3. **Broadcast** — submit via private mempool (MEV-protected)
4. **Confirm** — wait for inclusion, verify success on explorer

If any stage fails, the transaction is rejected with a clear error message.

---

## Deployment

### Vercel (Recommended)

```bash
# Landing
cd apps/landing && vercel --prod

# Dashboard
cd apps/dashboard && vercel --prod
```

### Docker

```bash
docker build -t sentinelx .
docker run -p 3000:3000 --env-file .env sentinelx
```

---

## Contributing

1. Fork the repository
2. Create a feature branch (`git checkout -b feature/new-agent`)
3. Commit changes (`git commit -m 'Add new agent: GasOptimizer'`)
4. Push to branch (`git push origin feature/new-agent`)
5. Open a Pull Request

---

## License

MIT — see [LICENSE](LICENSE) for details.

---

<div align="center">

**Built for the [MiMo 100T Creator Program](https://100t.xiaomimimo.com)**

*Powered by MiMo V2.5 Pro — Xiaomi's frontier reasoning model*

</div>
