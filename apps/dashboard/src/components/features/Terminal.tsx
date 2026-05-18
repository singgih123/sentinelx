'use client';

import { useState } from 'react';

const HISTORY = [
  { input: 'scan alpha --chain base --min-score 80', output: 'Found 3 tokens above threshold: NEURAL (94), AERO (86), VIRTUAL (82)' },
  { input: 'audit 0x7a3f...8e2d --chain ethereum', output: 'Score: 72/100 | High: 1 (mint function) | Medium: 1 (no timelock) | Safe to interact with caution' },
  { input: 'whale track --chain solana --min-size 500k', output: 'Tracking 12 whale wallets on Solana. Last move: 5Yz8...kP2m sold 45K SOL ($890K) 12m ago' },
];

export default function Terminal() {
  const [input, setInput] = useState('');
  const [history, setHistory] = useState(HISTORY);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!input.trim()) return;
    setHistory([...history, { input, output: 'Processing via MiMo V2.5 Pro...' }]);
    setInput('');
  };

  return (
    <div>
      <h2 className="text-2xl font-bold mb-2">⚡ Terminal</h2>
      <p className="text-zinc-500 text-sm mb-8">Direct agent commands — talk to the swarm in plain English</p>

      <div className="bg-[#0d0d12] border border-sentinel-border rounded-xl p-6 font-mono text-sm h-[600px] flex flex-col">
        <div className="flex-1 overflow-y-auto space-y-4 mb-4">
          {history.map((h, i) => (
            <div key={i}>
              <div className="text-sentinel-primary">$ {h.input}</div>
              <div className="text-zinc-400 mt-1 pl-2">{h.output}</div>
            </div>
          ))}
        </div>
        <form onSubmit={handleSubmit} className="flex items-center gap-2 border-t border-sentinel-border pt-4">
          <span className="text-sentinel-primary">$</span>
          <input
            value={input}
            onChange={e => setInput(e.target.value)}
            placeholder="Type a command..."
            className="flex-1 bg-transparent outline-none text-white placeholder-zinc-600"
          />
        </form>
      </div>
    </div>
  );
}
