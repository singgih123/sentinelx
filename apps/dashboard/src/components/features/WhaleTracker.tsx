'use client';

const WHALE_MOVES = [
  { wallet: '0x7a3f...8e2d', label: 'Jump Trading', action: 'Buy', token: 'PEPE', amount: '$2.4M', chain: 'Ethereum', time: '3m ago' },
  { wallet: '5Yz8...kP2m', label: 'Alameda Remnant', action: 'Sell', token: 'SOL', amount: '$890K', chain: 'Solana', time: '12m ago' },
  { wallet: '0xd8f2...1a4c', label: 'Smart Money #47', action: 'Buy', token: 'AERO', amount: '$1.1M', chain: 'Base', time: '28m ago' },
  { wallet: '0x9e1b...7f3a', label: 'Wintermute', action: 'Bridge', token: 'ETH', amount: '$5.2M', chain: 'Arbitrum', time: '45m ago' },
  { wallet: '8Kp3...wR9n', label: 'VC Fund #12', action: 'Buy', token: 'JUP', amount: '$3.7M', chain: 'Solana', time: '1h ago' },
];

export default function WhaleTracker() {
  return (
    <div>
      <h2 className="text-2xl font-bold mb-2">🐋 Whale Tracker</h2>
      <p className="text-zinc-500 text-sm mb-8">Smart money movements with AI commentary — live across 5 chains</p>

      <div className="space-y-3">
        {WHALE_MOVES.map((w, i) => (
          <div key={i} className="glass-card rounded-xl p-4 hover:border-sentinel-primary/20 transition">
            <div className="flex items-center justify-between">
              <div className="flex items-center gap-4">
                <span className={`px-2 py-1 rounded text-xs font-medium ${w.action === 'Buy' ? 'bg-green-400/10 text-green-400' : w.action === 'Sell' ? 'bg-red-400/10 text-red-400' : 'bg-blue-400/10 text-blue-400'}`}>
                  {w.action}
                </span>
                <div>
                  <span className="text-white font-medium">{w.label}</span>
                  <span className="text-zinc-600 text-xs ml-2">{w.wallet}</span>
                </div>
              </div>
              <div className="text-right">
                <div className="text-white font-semibold">{w.amount} {w.token}</div>
                <div className="text-xs text-zinc-500">{w.chain} · {w.time}</div>
              </div>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}
