'use client';

const POSITIONS = [
  { asset: 'ETH', chain: 'Ethereum', amount: '12.4', value: '$46,128', allocation: '38%', pnl: '+$4,230' },
  { asset: 'SOL', chain: 'Solana', amount: '245', value: '$18,375', allocation: '15%', pnl: '+$2,100' },
  { asset: 'USDC', chain: 'Base', amount: '25,000', value: '$25,000', allocation: '21%', pnl: '+$890' },
  { asset: 'ARB', chain: 'Arbitrum', amount: '8,500', value: '$12,750', allocation: '10%', pnl: '-$340' },
  { asset: 'AERO', chain: 'Base', amount: '4,200', value: '$9,660', allocation: '8%', pnl: '+$1,560' },
  { asset: 'BNB', chain: 'BSC', amount: '15.2', value: '$9,120', allocation: '8%', pnl: '+$670' },
];

export default function Portfolio() {
  return (
    <div>
      <h2 className="text-2xl font-bold mb-2">⚖️ Portfolio</h2>
      <p className="text-zinc-500 text-sm mb-8">Cross-chain portfolio with auto-rebalancing powered by MiMo</p>

      <div className="grid grid-cols-4 gap-4 mb-8">
        <div className="glass-card rounded-xl p-4 text-center">
          <div className="text-2xl font-bold text-white">$121,033</div>
          <div className="text-xs text-zinc-500">Total Value</div>
        </div>
        <div className="glass-card rounded-xl p-4 text-center">
          <div className="text-2xl font-bold text-green-400">+$9,110</div>
          <div className="text-xs text-zinc-500">Total PnL</div>
        </div>
        <div className="glass-card rounded-xl p-4 text-center">
          <div className="text-2xl font-bold text-sentinel-primary">5</div>
          <div className="text-xs text-zinc-500">Chains</div>
        </div>
        <div className="glass-card rounded-xl p-4 text-center">
          <div className="text-2xl font-bold text-sentinel-secondary">6</div>
          <div className="text-xs text-zinc-500">Positions</div>
        </div>
      </div>

      <div className="glass-card rounded-xl overflow-hidden">
        <div className="grid grid-cols-6 gap-4 px-4 py-3 border-b border-sentinel-border text-xs text-zinc-500 font-medium">
          <span>Asset</span><span>Chain</span><span>Amount</span><span>Value</span><span>Allocation</span><span>PnL</span>
        </div>
        {POSITIONS.map((p, i) => (
          <div key={i} className="grid grid-cols-6 gap-4 px-4 py-3 border-b border-sentinel-border/50 text-sm hover:bg-white/5 transition">
            <span className="font-semibold text-white">{p.asset}</span>
            <span className="text-zinc-400">{p.chain}</span>
            <span className="text-zinc-300">{p.amount}</span>
            <span className="text-zinc-300">{p.value}</span>
            <span className="text-sentinel-primary">{p.allocation}</span>
            <span className={p.pnl.startsWith('+') ? 'text-green-400' : 'text-red-400'}>{p.pnl}</span>
          </div>
        ))}
      </div>
    </div>
  );
}
