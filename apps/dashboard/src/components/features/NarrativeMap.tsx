'use client';

const NARRATIVES = [
  { name: 'AI x DeFi', stage: 'Early Adoption', heat: 92, tokens: ['OLAS', 'FET', 'NEURAL'], trend: 'up' },
  { name: 'RWA Tokenization', stage: 'Momentum', heat: 87, tokens: ['ONDO', 'MAPLE', 'CFG'], trend: 'up' },
  { name: 'Restaking', stage: 'Peak', heat: 78, tokens: ['EIGEN', 'ETHFI', 'REZ'], trend: 'flat' },
  { name: 'Solana DePIN', stage: 'Early Adoption', heat: 84, tokens: ['HNT', 'MOBILE', 'RENDER'], trend: 'up' },
  { name: 'Base Ecosystem', stage: 'Momentum', heat: 81, tokens: ['AERO', 'BRETT', 'DEGEN'], trend: 'up' },
  { name: 'Memecoins', stage: 'Decline', heat: 45, tokens: ['PEPE', 'WIF', 'BONK'], trend: 'down' },
];

export default function NarrativeMap() {
  return (
    <div>
      <h2 className="text-2xl font-bold mb-2">🔮 Narrative Tracker</h2>
      <p className="text-zinc-500 text-sm mb-8">Emerging narratives ranked by momentum — identified by MiMo before consensus</p>

      <div className="grid grid-cols-2 gap-4">
        {NARRATIVES.map((n, i) => (
          <div key={i} className="glass-card rounded-xl p-5 hover:border-sentinel-primary/20 transition">
            <div className="flex items-center justify-between mb-3">
              <h4 className="font-semibold text-white">{n.name}</h4>
              <span className={`text-xs px-2 py-0.5 rounded-full ${n.heat >= 85 ? 'bg-green-400/10 text-green-400' : n.heat >= 60 ? 'bg-sentinel-accent/10 text-sentinel-accent' : 'bg-red-400/10 text-red-400'}`}>
                Heat: {n.heat}
              </span>
            </div>
            <div className="flex items-center justify-between">
              <span className="text-xs text-zinc-500">Stage: {n.stage}</span>
              <div className="flex gap-1">
                {n.tokens.map(t => (
                  <span key={t} className="text-xs px-2 py-0.5 rounded bg-sentinel-primary/10 text-sentinel-primary">{t}</span>
                ))}
              </div>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}
