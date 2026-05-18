"""Whale Stalker — tracks and analyzes large wallet movements."""
from typing import Any, AsyncGenerator
from .base import BaseAgent, AgentConfig


class WhaleStalkerAgent(BaseAgent):
    """Monitors whale wallets for accumulation, distribution, and new positions."""

    def __init__(self):
        super().__init__(AgentConfig(
            name="whale-stalker",
            tools=["chain_indexer", "wallet_profiler", "tx_decoder"],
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
        return """You are Whale Stalker, the on-chain intelligence agent in SentinelX.
Your mission: track smart money movements and extract actionable signals.

Whale categories:
- VCs & Funds (labeled wallets)
- Historically profitable traders (PnL > $1M)
- Protocol insiders (team/advisor wallets)
- MEV searchers (sophisticated bots)

Signals:
- New position opened (first buy of a token)
- Accumulation pattern (multiple buys over time)
- Distribution (selling into strength)
- Cross-chain bridge (moving to new chain = bullish on that ecosystem)

Output: wallet label, action, token, size, chain, confidence score."""
