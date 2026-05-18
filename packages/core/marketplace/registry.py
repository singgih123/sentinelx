"""Agent Registry — marketplace for community-built agents."""
from typing import Any, Optional
from pydantic import BaseModel
from datetime import datetime


class AgentListing(BaseModel):
    id: str
    name: str
    description: str
    author: str
    version: str = "1.0.0"
    category: str  # alpha, risk, yield, execution, data
    chains: list[str] = []
    rating: float = 0.0
    installs: int = 0
    mimo_model: str = "mimo-v2.5-pro"
    created_at: datetime = datetime.now()
    config_schema: dict[str, Any] = {}


class AgentRegistry:
    """Registry for discovering and managing agent plugins."""

    def __init__(self):
        self._agents: dict[str, AgentListing] = {}
        self._load_builtin()

    def _load_builtin(self):
        builtins = [
            AgentListing(id="alpha-hunter", name="Alpha Hunter", description="Discovers early-stage token opportunities", author="sentinelx", category="alpha", chains=["ethereum", "base", "solana", "arbitrum", "bsc"]),
            AgentListing(id="risk-sentinel", name="Risk Sentinel", description="Real-time threat detection and risk scoring", author="sentinelx", category="risk", chains=["ethereum", "base", "solana", "arbitrum", "bsc"]),
            AgentListing(id="yield-optimizer", name="Yield Optimizer", description="Finds optimal yield strategies across DeFi", author="sentinelx", category="yield", chains=["ethereum", "base", "arbitrum"]),
            AgentListing(id="mev-guardian", name="MEV Guardian", description="Protects transactions from MEV extraction", author="sentinelx", category="execution", chains=["ethereum", "base", "solana"]),
            AgentListing(id="narrative-tracker", name="Narrative Tracker", description="Identifies emerging crypto narratives", author="sentinelx", category="data", chains=["ethereum", "base", "solana", "arbitrum", "bsc"]),
            AgentListing(id="whale-stalker", name="Whale Stalker", description="Tracks smart money movements", author="sentinelx", category="alpha", chains=["ethereum", "base", "solana", "arbitrum", "bsc"]),
            AgentListing(id="portfolio-rebalancer", name="Portfolio Rebalancer", description="Automated portfolio management", author="sentinelx", category="execution", chains=["ethereum", "base", "solana", "arbitrum", "bsc"]),
            AgentListing(id="contract-auditor", name="Contract Auditor", description="AI-powered smart contract security analysis", author="sentinelx", category="risk", chains=["ethereum", "base", "arbitrum", "bsc"]),
            AgentListing(id="liquidity-sniper", name="Liquidity Sniper", description="Detects and executes on new liquidity events", author="sentinelx", category="execution", chains=["ethereum", "base", "solana"]),
            AgentListing(id="sentiment-oracle", name="Sentiment Oracle", description="Real-time market sentiment analysis", author="sentinelx", category="data", chains=["ethereum", "base", "solana", "arbitrum", "bsc"]),
        ]
        for agent in builtins:
            self._agents[agent.id] = agent

    def list_agents(self, category: str = None) -> list[AgentListing]:
        agents = list(self._agents.values())
        if category:
            agents = [a for a in agents if a.category == category]
        return sorted(agents, key=lambda a: a.installs, reverse=True)

    def get_agent(self, agent_id: str) -> Optional[AgentListing]:
        return self._agents.get(agent_id)

    def register(self, listing: AgentListing) -> bool:
        if listing.id in self._agents:
            return False
        self._agents[listing.id] = listing
        return True
