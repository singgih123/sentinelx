'use client';

interface SidebarProps {
  active: string;
  onNavigate: (page: string) => void;
}

const NAV_ITEMS = [
  { id: 'alpha', label: 'Alpha Hunter', icon: '🎯' },
  { id: 'risk', label: 'Risk Sentinel', icon: '🛡️' },
  { id: 'yield', label: 'Yield Optimizer', icon: '📈' },
  { id: 'whale', label: 'Whale Tracker', icon: '🐋' },
  { id: 'narrative', label: 'Narrative Map', icon: '🔮' },
  { id: 'auditor', label: 'Contract Auditor', icon: '🔍' },
  { id: 'swarm', label: 'Agent Swarm', icon: '🤖' },
  { id: 'portfolio', label: 'Portfolio', icon: '⚖️' },
  { id: 'sentiment', label: 'Sentiment', icon: '🧠' },
  { id: 'terminal', label: 'Terminal', icon: '⚡' },
];

export default function Sidebar({ active, onNavigate }: SidebarProps) {
  return (
    <aside className="w-64 h-screen bg-sentinel-card border-r border-sentinel-border p-4 flex flex-col">
      <div className="mb-8">
        <h1 className="text-xl font-bold gradient-text">SentinelX</h1>
        <p className="text-xs text-zinc-500 mt-1">DeFi Intelligence Console</p>
      </div>
      <nav className="flex-1 space-y-1">
        {NAV_ITEMS.map(item => (
          <button
            key={item.id}
            onClick={() => onNavigate(item.id)}
            className={`w-full flex items-center gap-3 px-3 py-2.5 rounded-lg text-sm transition ${
              active === item.id
                ? 'bg-sentinel-primary/10 text-sentinel-primary border border-sentinel-primary/20'
                : 'text-zinc-400 hover:text-zinc-200 hover:bg-white/5'
            }`}
          >
            <span>{item.icon}</span>
            <span>{item.label}</span>
          </button>
        ))}
      </nav>
      <div className="pt-4 border-t border-sentinel-border">
        <div className="flex items-center gap-2 text-xs text-zinc-500">
          <span className="w-2 h-2 rounded-full bg-green-400 animate-pulse" />
          MiMo V2.5 Pro connected
        </div>
      </div>
    </aside>
  );
}
