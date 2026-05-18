'use client';

import { useState, useEffect } from 'react';

const AGENTS = [
  { name: 'Alpha Hunter', desc: 'Discovers early-stage tokens before they trend', icon: '🎯' },
  { name: 'Risk Sentinel', desc: 'Real-time threat detection & risk scoring', icon: '🛡️' },
  { name: 'Yield Optimizer', desc: 'Finds best risk-adjusted yield across DeFi', icon: '📈' },
  { name: 'MEV Guardian', desc: 'Protects txs from sandwich & frontrunning', icon: '⚡' },
  { name: 'Narrative Tracker', desc: 'Identifies emerging narratives before consensus', icon: '🔮' },
  { name: 'Whale Stalker', desc: 'Tracks smart money movements in real-time', icon: '🐋' },
  { name: 'Portfolio Rebalancer', desc: 'Automated cross-chain portfolio management', icon: '⚖️' },
  { name: 'Contract Auditor', desc: 'AI-powered smart contract security analysis', icon: '🔍' },
  { name: 'Liquidity Sniper', desc: 'Detects new liquidity & executes safe entries', icon: '🎪' },
  { name: 'Sentiment Oracle', desc: 'Quantifies market psychology from all sources', icon: '🧠' },
];

const FEATURES = [
  'Multi-Agent Swarm Orchestration', 'Cross-Chain Portfolio Tracking', 'Real-Time Alpha Signals',
  'MEV Protection (Flashbots + Jito)', 'AI Contract Auditing', 'Whale Movement Alerts',
  'Narrative Heat Mapping', 'Yield Strategy Builder', 'Liquidity Event Detection',
  'Sentiment Divergence Alerts', 'On-Chain Task Protocol', 'Agent Marketplace',
  'Consensus Decision Engine', 'Risk Score Dashboard', 'Auto-Rebalancing Engine',
  'Private Transaction Routing', 'Multi-Sink Notifications', 'Strategy Backtesting',
  'Token Launch Scanner', 'DeFi Position Monitor',
];

const CHAINS = ['Ethereum', 'Base', 'Solana', 'Arbitrum', 'BSC'];

const TERMINAL_LINES = [
  '$ sentinelx scan --chain ethereum --mode alpha',
  '> Connecting to MiMo V2.5 Pro...',
  '> Alpha Hunter agent initialized',
  '> Scanning 2,847 new pairs (last 24h)...',
  '> Risk Sentinel: filtering honeypots...',
  '> Found 12 high-confidence opportunities',
  '> Top signal: 0x7a3f... (Base) — Score: 94/100',
  '> Smart money inflow: +$847K (3 whale wallets)',
  '> Narrative: "AI x DeFi" — Stage: Early Adoption',
  '> Executing via MEV Guardian (Flashbots Protect)...',
  '> ✓ Position opened. TX: 0x8f2e...4a1b',
];

export default function Home() {
  const [terminalIndex, setTerminalIndex] = useState(0);

  useEffect(() => {
    const interval = setInterval(() => {
      setTerminalIndex(prev => (prev < TERMINAL_LINES.length - 1 ? prev + 1 : prev));
    }, 800);
    return () => clearInterval(interval);
  }, []);

  return (
    <main className="min-h-screen">
      {/* Hero */}
      <section className="relative px-6 pt-20 pb-32 max-w-7xl mx-auto">
        <div className="absolute inset-0 bg-gradient-to-b from-sentinel-primary/5 via-transparent to-transparent pointer-events-none" />
        <nav className="flex items-center justify-between mb-20">
          <h1 className="text-2xl font-bold">
            <span className="gradient-text">SentinelX</span>
          </h1>
          <div className="flex gap-6 text-sm text-zinc-400">
            <a href="#agents" className="hover:text-sentinel-primary transition">Agents</a>
            <a href="#features" className="hover:text-sentinel-primary transition">Features</a>
            <a href="#architecture" className="hover:text-sentinel-primary transition">Architecture</a>
            <a href="https://github.com/singgih123/sentinelx" className="hover:text-sentinel-primary transition">GitHub</a>
          </div>
        </nav>

        <div className="text-center max-w-4xl mx-auto">
          <div className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full glass-card text-xs text-sentinel-primary mb-8">
            <span className="w-2 h-2 rounded-full bg-sentinel-primary animate-pulse" />
            Powered by MiMo V2.5 Pro
          </div>
          <h2 className="text-5xl md:text-7xl font-extrabold leading-tight mb-6">
            <span className="gradient-text">Autonomous DeFi</span>
            <br />Intelligence Network
          </h2>
          <p className="text-xl text-zinc-400 max-w-2xl mx-auto mb-12">
            10 AI agents. 5 chains. 20 features. One conversation.
            <br />The entire DeFi stack, orchestrated by MiMo.
          </p>
          <div className="flex gap-4 justify-center">
            <a href="https://dashboard-psi-smoky-61.vercel.app" className="px-8 py-3 rounded-lg bg-sentinel-primary text-black font-semibold hover:shadow-[0_0_30px_rgba(122,252,255,0.3)] transition">
              Launch Dashboard
            </a>
            <a href="https://github.com/singgih123/sentinelx" className="px-8 py-3 rounded-lg glass-card text-sentinel-primary font-semibold hover:border-sentinel-primary/50 transition">
              View Source
            </a>
          </div>
        </div>

        {/* Terminal Demo */}
        <div className="mt-20 max-w-3xl mx-auto terminal-bg rounded-xl p-6 shadow-2xl">
          <div className="flex gap-2 mb-4">
            <div className="w-3 h-3 rounded-full bg-red-500/80" />
            <div className="w-3 h-3 rounded-full bg-yellow-500/80" />
            <div className="w-3 h-3 rounded-full bg-green-500/80" />
          </div>
          <div className="space-y-1 text-sm">
            {TERMINAL_LINES.slice(0, terminalIndex + 1).map((line, i) => (
              <div key={i} className={line.startsWith('$') ? 'text-sentinel-primary' : line.startsWith('>') ? 'text-zinc-300' : 'text-zinc-500'}>
                {line}
                {i === terminalIndex && <span className="animate-pulse ml-1">▊</span>}
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Chains */}
      <section className="px-6 py-16 max-w-7xl mx-auto">
        <div className="flex justify-center gap-8 flex-wrap">
          {CHAINS.map(chain => (
            <div key={chain} className="glass-card px-6 py-3 rounded-full text-sm font-medium text-zinc-300">
              {chain}
            </div>
          ))}
        </div>
      </section>

      {/* Agents */}
      <section id="agents" className="px-6 py-20 max-w-7xl mx-auto">
        <h3 className="text-3xl font-bold text-center mb-4">
          <span className="gradient-text">10 Autonomous Agents</span>
        </h3>
        <p className="text-center text-zinc-400 mb-12">Each agent is a specialist. Together, they cover the entire DeFi surface.</p>
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-5 gap-4">
          {AGENTS.map(agent => (
            <div key={agent.name} className="glass-card rounded-xl p-5 hover:border-sentinel-primary/30 transition group">
              <div className="text-2xl mb-3">{agent.icon}</div>
              <h4 className="font-semibold text-white mb-1 group-hover:text-sentinel-primary transition">{agent.name}</h4>
              <p className="text-xs text-zinc-500">{agent.desc}</p>
            </div>
          ))}
        </div>
      </section>

      {/* Features */}
      <section id="features" className="px-6 py-20 max-w-7xl mx-auto">
        <h3 className="text-3xl font-bold text-center mb-4">
          <span className="gradient-text">20 Live Features</span>
        </h3>
        <p className="text-center text-zinc-400 mb-12">All streaming. All open source. All powered by MiMo V2.5 Pro.</p>
        <div className="grid grid-cols-2 md:grid-cols-4 gap-3">
          {FEATURES.map((feat, i) => (
            <div key={i} className="glass-card rounded-lg px-4 py-3 text-sm text-zinc-300 hover:text-sentinel-primary hover:border-sentinel-primary/20 transition">
              {feat}
            </div>
          ))}
        </div>
      </section>

      {/* Architecture */}
      <section id="architecture" className="px-6 py-20 max-w-7xl mx-auto">
        <h3 className="text-3xl font-bold text-center mb-12">
          <span className="gradient-text">Architecture</span>
        </h3>
        <div className="terminal-bg rounded-xl p-8 max-w-3xl mx-auto text-sm">
          <pre className="text-zinc-300">{`
┌─────────────────────────────────────────────────────┐
│                   USER INTERFACE                      │
│         Landing · Dashboard · CLI · SDK              │
└──────────────────────┬──────────────────────────────┘
                       │
┌──────────────────────▼──────────────────────────────┐
│                  MiMo ROUTER                         │
│     Task Complexity → Model Selection → Fallback    │
└──────────────────────┬──────────────────────────────┘
                       │
┌──────────────────────▼──────────────────────────────┐
│               AGENT SWARM (10 agents)                │
│  Alpha · Risk · Yield · MEV · Narrative · Whale     │
│  Portfolio · Auditor · Sniper · Sentiment           │
└──────────────────────┬──────────────────────────────┘
                       │
┌──────────────────────▼──────────────────────────────┐
│              ON-CHAIN TASK PROTOCOL                   │
│        Verify → Simulate → Broadcast → Confirm      │
└──────────────────────┬──────────────────────────────┘
                       │
┌──────────────────────▼──────────────────────────────┐
│                CHAIN ADAPTERS                         │
│     Ethereum · Base · Solana · Arbitrum · BSC       │
└─────────────────────────────────────────────────────┘
          `}</pre>
        </div>
      </section>

      {/* MiMo Integration */}
      <section className="px-6 py-20 max-w-7xl mx-auto text-center">
        <div className="glass-card rounded-2xl p-12 max-w-3xl mx-auto">
          <h3 className="text-2xl font-bold mb-4">
            Built on <span className="gradient-text">MiMo V2.5 Pro</span>
          </h3>
          <p className="text-zinc-400 mb-6">
            Every AI surface in SentinelX is powered by Xiaomi MiMo V2.5 Pro.
            From alpha discovery to contract auditing, MiMo handles the reasoning.
          </p>
          <div className="grid grid-cols-3 gap-4 text-center">
            <div>
              <div className="text-2xl font-bold text-sentinel-primary">~200M</div>
              <div className="text-xs text-zinc-500">Tokens/day</div>
            </div>
            <div>
              <div className="text-2xl font-bold text-sentinel-secondary">10</div>
              <div className="text-xs text-zinc-500">AI Agents</div>
            </div>
            <div>
              <div className="text-2xl font-bold text-sentinel-accent">5</div>
              <div className="text-xs text-zinc-500">Chains</div>
            </div>
          </div>
        </div>
      </section>

      {/* Footer */}
      <footer className="px-6 py-12 border-t border-sentinel-border max-w-7xl mx-auto">
        <div className="flex justify-between items-center text-sm text-zinc-500">
          <span className="gradient-text font-semibold">SentinelX</span>
          <span>Built for MiMo 100T Creator Program</span>
          <a href="https://github.com/singgih123/sentinelx" className="hover:text-sentinel-primary transition">GitHub</a>
        </div>
      </footer>
    </main>
  );
}
