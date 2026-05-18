'use client';

const YIELDS = [
  { protocol: 'Aave V3', pool: 'USDC Lending', chain: 'Ethereum', apy: '8.2%', tvl: '$2.1B', risk: 'Low' },
  { protocol: 'Aerodrome', pool: 'ETH/USDC CL', chain: 'Base', apy: '34.5%', tvl: '$89M', risk: 'Medium' },
  { protocol: 'Kamino', pool: 'SOL/USDC', chain: 'Solana', apy: '28.7%', tvl: '$156M', risk: 'Medium' },
  { protocol: 'Pendle', pool: 'stETH YT', chain: 'Arbitrum', apy: '45.2%', tvl: '$340M', risk: 'High' },
  { protocol: 'Venus', pool: 'BNB Lending', chain: 'BSC', apy: '6.8%', tvl: '$890M', risk: 'Low' },
  { protocol: 'Morpho', pool: 'wstETH/USDC', chain: 'Ethereum', apy: '12.4%', tvl: '$1.2B', risk: 'Low' },
];

export default function YieldOptimizer() {
  return (
    <div>
      <h2 className="text-2xl font-bold mb-2">📈 Yield Optimizer</h2>
      <p className="text-zinc-500 text-sm mb-8">Best risk-adjusted yields across 5 chains — ranked by MiMo</p>

      <div className="grid grid-cols-4 gap-4 mb-8">
        <div className="glass-card rounded-xl p-4 text-center">
          <div className="text-2xl font-bold text-sentinel-primary">18.4%</div>
          <div className="text-xs text-zinc-500">Avg Portfolio APY</div>
        </div>
        <div className="glass-card rounded-xl p-4 text-center">
          <div className="text-2xl font-bold text-sentinel-secondary">$47.2K</div>
          <div className="text-xs text-zinc-500">Total Deployed</div>
        </div>
        <div className="glass-card rounded-xl p-4 text-center">
          <div className="text-2xl font-bold text-green-400">$8.7K</div>
          <div className="text-xs text-zinc-500">Projected Annual</div>
        </div>
        <div className="glass-card rounded-xl p-4 text-center">
          <div className="text-2xl font-bold text-sentinel-accent">6</div>
          <div className="text-xs text-zinc-500">Active Strategies</div>
        </div>
      </div>

      <div className="glass-card rounded-xl overflow-hidden">
        <div className="grid grid-cols-6 gap-4 px-4 py-3 border-b border-sentinel-border text-xs text-zinc-500 font-medium">
          <span>Protocol</span><span>Pool</span><span>Chain</span><span>APY</span><span>TVL</span><span>Risk</span>
        </div>
        {YIELDS.map((y, i) => (
          <div key={i} className="grid grid-cols-6 gap-4 px-4 py-3 border-b border-sentinel-border/50 text-sm hover:bg-white/5 transition">
            <span className="font-medium text-white">{y.protocol}</span>
            <span className="text-zinc-400">{y.pool}</span>
            <span className="text-zinc-400">{y.chain}</span>
            <span className="text-green-400 font-semibold">{y.apy}</span>
            <span className="text-zinc-300">{y.tvl}</span>
            <span className={`text-xs ${y.risk === 'Low' ? 'text-green-400' : y.risk === 'Medium' ? 'text-sentinel-accent' : 'text-red-400'}`}>{y.risk}</span>
          </div>
        ))}
      </div>
    </div>
  );
}
