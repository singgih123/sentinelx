'use client';

import { useState } from 'react';

export default function ContractAuditor() {
  const [address, setAddress] = useState('');
  const [result, setResult] = useState<any>(null);

  const mockAudit = () => {
    setResult({
      score: 72,
      findings: [
        { severity: 'high', title: 'Mint function not restricted', desc: 'Owner can mint unlimited tokens' },
        { severity: 'medium', title: 'No timelock on admin functions', desc: 'Admin changes take effect immediately' },
        { severity: 'low', title: 'Missing event emissions', desc: 'Some state changes dont emit events' },
        { severity: 'info', title: 'Standard ERC-20 implementation', desc: 'Based on OpenZeppelin 4.9' },
      ],
    });
  };

  return (
    <div>
      <h2 className="text-2xl font-bold mb-2">🔍 Contract Auditor</h2>
      <p className="text-zinc-500 text-sm mb-8">Paste any contract address — MiMo reads and scores it instantly</p>

      <div className="flex gap-3 mb-8">
        <input
          value={address}
          onChange={e => setAddress(e.target.value)}
          placeholder="0x... or paste Solana address"
          className="flex-1 px-4 py-3 rounded-lg bg-sentinel-card border border-sentinel-border text-white placeholder-zinc-600 focus:border-sentinel-primary/50 outline-none"
        />
        <button onClick={mockAudit} className="px-6 py-3 rounded-lg bg-sentinel-primary/10 text-sentinel-primary border border-sentinel-primary/20 font-medium hover:bg-sentinel-primary/20 transition">
          Audit
        </button>
      </div>

      {result && (
        <div className="glass-card rounded-xl p-6">
          <div className="flex items-center gap-4 mb-6">
            <div className="text-4xl font-bold text-sentinel-accent">{result.score}/100</div>
            <div className="text-sm text-zinc-400">Security Score</div>
          </div>
          <div className="space-y-3">
            {result.findings.map((f: any, i: number) => (
              <div key={i} className="flex items-start gap-3 p-3 rounded-lg bg-black/30">
                <span className={`text-xs px-2 py-0.5 rounded font-medium ${f.severity === 'high' ? 'bg-red-400/10 text-red-400' : f.severity === 'medium' ? 'bg-sentinel-accent/10 text-sentinel-accent' : f.severity === 'low' ? 'bg-blue-400/10 text-blue-400' : 'bg-zinc-700 text-zinc-400'}`}>
                  {f.severity}
                </span>
                <div>
                  <div className="text-sm font-medium text-white">{f.title}</div>
                  <div className="text-xs text-zinc-500">{f.desc}</div>
                </div>
              </div>
            ))}
          </div>
        </div>
      )}
    </div>
  );
}
