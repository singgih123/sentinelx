'use client';

import { useState } from 'react';

const AGENTS = [
  { id: 'alpha-hunter', name: 'Alpha Hunter', status: 'active', tasks: 12, tokens: '45.2K' },
  { id: 'risk-sentinel', name: 'Risk Sentinel', status: 'active', tasks: 8, tokens: '23.1K' },
  { id: 'yield-optimizer', name: 'Yield Optimizer', status: 'active', tasks: 5, tokens: '18.7K' },
  { id: 'mev-guardian', name: 'MEV Guardian', status: 'standby', tasks: 3, tokens: '12.4K' },
  { id: 'narrative-tracker', name: 'Narrative Tracker', status: 'active', tasks: 7, tokens: '31.8K' },
  { id: 'whale-stalker', name: 'Whale Stalker', status: 'active', tasks: 15, tokens: '52.3K' },
  { id: 'portfolio-rebalancer', name: 'Portfolio Rebalancer', status: 'standby', tasks: 2, tokens: '8.9K' },
  { id: 'contract-auditor', name: 'Contract Auditor', status: 'active', tasks: 4, tokens: '28.6K' },
  { id: 'liquidity-sniper', name: 'Liquidity Sniper', status: 'standby', tasks: 1, tokens: '6.2K' },
  { id: 'sentiment-oracle', name: 'Sentiment Oracle', status: 'active', tasks: 9, tokens: '34.1K' },
];

export default function AgentSwarm() {
  const [strategy, setStrategy] = useState('parallel');

  return (
    <div>
      <h2 className="text-2xl font-bold mb-2">🤖 Agent Swarm</h2>
      <p className="text-zinc-500 text-sm mb-8">Orchestrate 10 agents — parallel, sequential, or consensus mode</p>

      <div className="flex gap-3 mb-8">
        {['parallel', 'sequential', 'consensus'].map(s => (
          <button
            key={s}
            onClick={() => setStrategy(s)}
            className={`px-4 py-2 rounded-lg text-sm capitalize transition ${strategy === s ? 'bg-sentinel-primary/10 text-sentinel-primary border border-sentinel-primary/20' : 'glass-card text-zinc-400 hover:text-zinc-200'}`}
          >
            {s}
          </button>
        ))}
      </div>

      <div className="grid grid-cols-2 gap-3">
        {AGENTS.map(agent => (
          <div key={agent.id} className="glass-card rounded-xl p-4 flex items-center justify-between hover:border-sentinel-primary/20 transition">
            <div className="flex items-center gap-3">
              <span className={`w-2.5 h-2.5 rounded-full ${agent.status === 'active' ? 'bg-green-400 animate-pulse' : 'bg-zinc-600'}`} />
              <div>
                <div className="text-sm font-medium text-white">{agent.name}</div>
                <div className="text-xs text-zinc-500">{agent.tasks} tasks today</div>
              </div>
            </div>
            <div className="text-right">
              <div className="text-xs text-sentinel-primary">{agent.tokens} tokens</div>
              <div className="text-xs text-zinc-600 capitalize">{agent.status}</div>
            </div>
          </div>
        ))}
      </div>

      <div className="mt-6 glass-card rounded-xl p-5">
        <h3 className="font-semibold mb-3">Swarm Stats</h3>
        <div className="grid grid-cols-4 gap-4 text-center">
          <div><div className="text-xl font-bold text-sentinel-primary">261.3K</div><div className="text-xs text-zinc-500">Tokens Used Today</div></div>
          <div><div className="text-xl font-bold text-green-400">66</div><div className="text-xs text-zinc-500">Tasks Completed</div></div>
          <div><div className="text-xl font-bold text-sentinel-secondary">7/10</div><div className="text-xs text-zinc-500">Agents Active</div></div>
          <div><div className="text-xl font-bold text-sentinel-accent">1.2s</div><div className="text-xs text-zinc-500">Avg Latency</div></div>
        </div>
      </div>
    </div>
  );
}
