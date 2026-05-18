'use client';

import { useState } from 'react';
import Sidebar from '@/components/Sidebar';
import AlphaHunter from '@/components/features/AlphaHunter';
import RiskDashboard from '@/components/features/RiskDashboard';
import YieldOptimizer from '@/components/features/YieldOptimizer';
import WhaleTracker from '@/components/features/WhaleTracker';
import NarrativeMap from '@/components/features/NarrativeMap';
import ContractAuditor from '@/components/features/ContractAuditor';
import AgentSwarm from '@/components/features/AgentSwarm';
import Portfolio from '@/components/features/Portfolio';
import Sentiment from '@/components/features/Sentiment';
import Terminal from '@/components/features/Terminal';

const PAGES: Record<string, React.ComponentType> = {
  alpha: AlphaHunter,
  risk: RiskDashboard,
  yield: YieldOptimizer,
  whale: WhaleTracker,
  narrative: NarrativeMap,
  auditor: ContractAuditor,
  swarm: AgentSwarm,
  portfolio: Portfolio,
  sentiment: Sentiment,
  terminal: Terminal,
};

export default function Dashboard() {
  const [activePage, setActivePage] = useState('alpha');
  const ActiveComponent = PAGES[activePage] || AlphaHunter;

  return (
    <div className="flex h-screen">
      <Sidebar active={activePage} onNavigate={setActivePage} />
      <main className="flex-1 overflow-y-auto p-6">
        <ActiveComponent />
      </main>
    </div>
  );
}
