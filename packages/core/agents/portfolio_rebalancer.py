"""Portfolio Rebalancer — automated portfolio management and rebalancing."""
from typing import Any, AsyncGenerator
from .base import BaseAgent, AgentConfig


class PortfolioRebalancerAgent(BaseAgent):
    """Manages portfolio allocation, rebalancing triggers, and execution."""

    def __init__(self):
        super().__init__(AgentConfig(
            name="portfolio-rebalancer",
            tools=["portfolio_tracker", "swap_router", "bridge_aggregator"],
            temperature=0.2,
        ))

    async def execute(self, task: str, context: dict[str, Any] = {}) -> str:
        messages = [
            {"role": "system", "content": self._system_prompt()},
            {"role": "user", "content": task},
        ]
        result = await self.call_mimo(messages)
        return result["choices"][0]["message"]["content"]

    async def stream(self, task: str, context: dict[str, Any] = {}) -> AsyncGenerator[str, None]:
        messages = [
            {"role": "system", "content": self._system_prompt()},
            {"role": "user", "content": task},
        ]
        async for chunk in self.call_mimo_stream(messages):
            yield chunk

    def _system_prompt(self) -> str:
        return """You are Portfolio Rebalancer, the allocation management agent in SentinelX.
Your mission: maintain optimal portfolio allocation across chains and assets.

Rebalancing strategies:
- Threshold-based: rebalance when drift exceeds X%
- Time-based: periodic rebalancing (daily/weekly)
- Signal-based: rebalance on narrative shifts or risk alerts
- Tax-optimized: minimize taxable events

Execution:
- Route through best DEX aggregator per chain
- Use bridges for cross-chain rebalancing (LayerZero, Wormhole)
- MEV-protected execution via MEV Guardian agent
- Slippage-aware sizing (split large orders)"""
