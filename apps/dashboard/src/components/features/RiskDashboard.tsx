'use client';

const RISK_ITEMS = [
  { protocol: 'Aave V3', chain: 'Ethereum', risk: 12, status: 'Safe', hf: '2.4' },
  { protocol: 'GMX', chain: 'Arbitrum', risk: 34, status: 'Low', hf: '1.8' },
  { protocol: 'Raydium', chain: 'Solana', risk: 45, status: 'Medium', hf: 'N/A' },
  { protocol: 'PancakeSwap', chain: 'BSC', risk: 28, status: 'Low', hf: 'N/A' },
  { protocol: 'Aerodrome', chain: 'Base', risk: 19, status: 'Safe', hf: 'N/A' },
];

const ALERTS = [
  { level: 'warning', msg: 'USDC depeg risk detected on Base — deviation 0.3%', time: '2m ago' },
  { level: 'info', msg: 'New proxy upgrade detected: 0x7a3f... (Arbitrum)', time: '15m ago' },
  { level: 'critical', msg: 'Honeypot detected: FAKE token on BSC — avoid', time: '1h ago' },
];

export default function RiskDashboard() {
  return (
    <div>
      <h2 className="text-2xl font-bold mb-2">🛡️ Risk Sentinel</h2>
      <p className="text-zinc-500 text-sm mb-8">Real-time threat detection & portfolio risk scoring</p>

      <div className="grid grid-cols-3 gap-4 mb-8">
        <div className="glass-card rounded-xl p-5 text-center">
          <div className="text-3xl font-bold text-green-400">23</div>
          <div className="text-xs text-zinc-500 mt-1">Portfolio Risk Score</div>
        </div>
        <div className="glass-card rounded-xl p-5 text-center">
          <div className="text-3xl font-bold text-sentinel-primary">5</div>
          <div className="text-xs text-zinc-500 mt-1">Active Positions</div>
        </div>
        <div className="glass-card rounded-xl p-5 text-center">
          <div className="text-3xl font-bold text-sentinel-accent">3</div>
          <div className="text-xs text-zinc-500 mt-1">Active Alerts</div>
        </div>
      </div>

      <div className="grid grid-cols-2 gap-6">
        <div className="glass-card rounded-xl p-5">
          <h3 className="font-semibold mb-4">Position Risk</h3>
          {RISK_ITEMS.map((item, i) => (
            <div key={i} className="flex items-center justify-between py-2 border-b border-sentinel-border/50 last:border-0">
              <div>
                <span className="text-sm font-medium text-white">{item.protocol}</span>
                <span className="text-xs text-zinc-500 ml-2">{item.chain}</span>
              </div>
              <div className="flex items-center gap-3">
                {item.hf !== 'N/A' && <span className="text-xs text-zinc-400">HF: {item.hf}</span>}
                <span className={`text-xs px-2 py-0.5 rounded-full ${item.risk < 20 ? 'bg-green-400/10 text-green-400' : item.risk < 40 ? 'bg-sentinel-primary/10 text-sentinel-primary' : 'bg-sentinel-accent/10 text-sentinel-accent'}`}>
                  {item.status}
                </span>
              </div>
            </div>
          ))}
        </div>

        <div className="glass-card rounded-xl p-5">
          <h3 className="font-semibold mb-4">Live Alerts</h3>
          {ALERTS.map((alert, i) => (
            <div key={i} className="flex items-start gap-3 py-2 border-b border-sentinel-border/50 last:border-0">
              <span className={`mt-1 w-2 h-2 rounded-full flex-shrink-0 ${alert.level === 'critical' ? 'bg-red-400' : alert.level === 'warning' ? 'bg-yellow-400' : 'bg-blue-400'}`} />
              <div className="flex-1">
                <p className="text-sm text-zinc-300">{alert.msg}</p>
                <p className="text-xs text-zinc-600 mt-0.5">{alert.time}</p>
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}
