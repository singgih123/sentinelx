import type { Metadata } from 'next';
import './globals.css';

export const metadata: Metadata = {
  title: 'SentinelX — Autonomous DeFi Intelligence Network',
  description: 'AI-native agent swarm for DeFi. 10 autonomous agents, 5 chains, 20+ features. Powered by MiMo V2.5 Pro.',
  openGraph: {
    title: 'SentinelX — Autonomous DeFi Intelligence Network',
    description: 'AI-native agent swarm for DeFi. Powered by MiMo V2.5 Pro.',
    images: ['/og.png'],
  },
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en" className="dark">
      <head>
        <link rel="preconnect" href="https://fonts.googleapis.com" />
        <link href="https://fonts.googleapis.com/css2?family=Inter:wght@400;500;600;700;800&family=JetBrains+Mono:wght@400;500&display=swap" rel="stylesheet" />
      </head>
      <body className="antialiased">{children}</body>
    </html>
  );
}
