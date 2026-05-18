'use client';

import { useState } from 'react';

const MOCK_SIGNALS = [
  { token: 'NEURAL', chain: 'Base', score: 94, price: '$0.0047', change: '+847%', liquidity: '$1.2M', whales: 3, age: '4h' },
  { token: 'AXIOM', chain: 'Solana', score: 89, price: '$0.12', change: '+312%', liquidity: '$890K', whales: 5, age: '6h' },
  { token: 'VORTEX', chain: 'Ethereum', score: 86, price: '$2.34', change: '+156%', liquidity: '$3.4M', whales: 7, age: '12h' },
  { token: 'PULSE', chain: 'Arbitrum', score: 82, price: '$0.067', change: '+234%', liquidity: '$670K', whales: 2, age: '8h' },
  { token: 'DRIFT', chain: 'BSC', score: 78, price: '$0.0089', change: '+189%', liquidity: '$450K', whales: 4, age: '2h' },
];

export default function AlphaHunter() {
  const [scanning, setScanning] = useState(false);

  return (
    <div>
      <div className="flex items-center justify-between mb-8">
        <div>
          <h2 className="text-2xl font-bold">🎯 Alpha Hunter</h2>
          <p className="text-zinc-500 text-sm mt-1">Early-stage token discovery powered by MiMo V2.5 Pro</p>
        </div>
        <button
          onClick={() => setScanning(!scanning)}
          className="px-4 py-2 rounded-lg bg-sentinel-primary/10 text-sentinel-primary border border-sentinel-primary/20 text-sm hover:bg-sentinel-primary/20 transition"
        >
          {scanning ? 'Scanning...' : 'Run Scan'}
        </button>
      </div>

      <div className="grid grid-cols-5 gap-3 mb-6">
        {['Ethereum', 'Base', 'Solana', 'Arbitrum', 'BSC'].map(chain => (
          <div key={chain} className="glass-card rounded-lg p-3 text-center text-xs">
            <div className="text-zinc-400">{chain}</div>
            <div className="text-sentinel-primary font-semibold mt-1">{Math.floor(Math.random() * 500 + 100)} pairs</div>
          </div>
        ))}
      </div>

      <div className="glass-card rounded-xl overflow-hidden">
        <div className="grid grid-cols-8 gap-4 px-4 py-3 border-b border-sentinel-border text-xs text-zinc-500 font-medium">
          <span>Token</span><span>Chain</span><span>Score</span><span>Price</span><span>24h</span><span>Liquidity</span><span>Whales</span><span>Age</span>
        </div>
        {MOCK_SIGNALS.map((s, i) => (
          <div key={i} className="grid grid-cols-8 gap-4 px-4 py-3 border-b border-sentinel-border/50 text-sm hover:bg-white/5 transition">
            <span className="font-semibold text-white">{s.token}</span>
            <span className="text-zinc-400">{s.chain}</span>
            <span className={s.score >= 90 ? 'text-green-400 font-bold' : s.score >= 80 ? 'text-sentinel-primary' : 'text-sentinel-accent'}>{s.score}</span>
            <span className="text-zinc-300">{s.price}</span>
            <span className="text-green-400">{s.change}</span>
            <span className="text-zinc-300">{s.liquidity}</span>
            <span className="text-sentinel-secondary">{s.whales}</span>
            <span className="text-zinc-500">{s.age}</span>
          </div>
        ))}
      </div>
    </div>
  );
}
