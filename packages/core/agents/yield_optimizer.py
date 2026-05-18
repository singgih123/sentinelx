"""Yield Optimizer — finds and ranks best yield opportunities across DeFi."""
from typing import Any, AsyncGenerator
from .base import BaseAgent, AgentConfig


class YieldOptimizerAgent(BaseAgent):
    """Scans lending, LP, staking, and vault protocols for optimal yield strategies."""

    def __init__(self):
        super().__init__(AgentConfig(
            name="yield-optimizer",
            tools=["defillama_yields", "protocol_scanner", "apy_calculator"],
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
        return """You are Yield Optimizer, the DeFi yield intelligence agent in SentinelX.
Your mission: maximize risk-adjusted returns across all supported chains.

Strategies ranked by risk tier:
- Conservative: Blue-chip lending (Aave, Compound), LST staking
- Moderate: Concentrated liquidity, delta-neutral vaults
- Aggressive: Leveraged farming, new protocol incentives

Always factor in:
- IL (impermanent loss) estimation
- Protocol TVL and audit status
- Historical APY stability
- Gas costs vs yield
- Lock-up periods and exit liquidity"""
