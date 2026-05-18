'use client';

const SENTIMENT_DATA = [
  { asset: 'BTC', score: 72, trend: 'Bullish', sources: 'CT + On-chain', signal: 'Accumulation phase' },
  { asset: 'ETH', score: 65, trend: 'Neutral-Bull', sources: 'CT + Funding', signal: 'Consolidating' },
  { asset: 'SOL', score: 81, trend: 'Bullish', sources: 'CT + Volume', signal: 'Breakout incoming' },
  { asset: 'AI Tokens', score: 88, trend: 'Very Bullish', sources: 'CT + TVL', signal: 'Narrative peak' },
  { asset: 'Memecoins', score: 34, trend: 'Bearish', sources: 'CT + Volume', signal: 'Rotation out' },
];

export default function Sentiment() {
  return (
    <div>
      <h2 className="text-2xl font-bold mb-2">🧠 Sentiment Oracle</h2>
      <p className="text-zinc-500 text-sm mb-8">Market psychology quantified — aggregated from CT, on-chain, and news</p>

      <div className="grid grid-cols-3 gap-4 mb-8">
        <div className="glass-card rounded-xl p-5 text-center">
          <div className="text-3xl font-bold text-green-400">68</div>
          <div className="text-xs text-zinc-500 mt-1">Market Sentiment</div>
          <div className="text-xs text-green-400">Greed</div>
        </div>
        <div className="glass-card rounded-xl p-5 text-center">
          <div className="text-3xl font-bold text-sentinel-primary">+12</div>
          <div className="text-xs text-zinc-500 mt-1">24h Change</div>
          <div className="text-xs text-sentinel-primary">Improving</div>
        </div>
        <div className="glass-card rounded-xl p-5 text-center">
          <div className="text-3xl font-bold text-sentinel-accent">2</div>
          <div className="text-xs text-zinc-500 mt-1">Divergence Alerts</div>
          <div className="text-xs text-sentinel-accent">Price vs Sentiment</div>
        </div>
      </div>

      <div className="glass-card rounded-xl overflow-hidden">
        <div className="grid grid-cols-5 gap-4 px-4 py-3 border-b border-sentinel-border text-xs text-zinc-500 font-medium">
          <span>Asset</span><span>Score</span><span>Trend</span><span>Sources</span><span>Signal</span>
        </div>
        {SENTIMENT_DATA.map((s, i) => (
          <div key={i} className="grid grid-cols-5 gap-4 px-4 py-3 border-b border-sentinel-border/50 text-sm hover:bg-white/5 transition">
            <span className="font-medium text-white">{s.asset}</span>
            <span className={s.score >= 70 ? 'text-green-400 font-semibold' : s.score >= 50 ? 'text-sentinel-primary' : 'text-red-400'}>{s.score}</span>
            <span className="text-zinc-300">{s.trend}</span>
            <span className="text-zinc-500 text-xs">{s.sources}</span>
            <span className="text-zinc-400 text-xs">{s.signal}</span>
          </div>
        ))}
      </div>
    </div>
  );
}
