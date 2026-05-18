"""Liquidity Sniper — detects and executes on new liquidity events."""
from typing import Any, AsyncGenerator
from .base import BaseAgent, AgentConfig


class LiquiditySniperAgent(BaseAgent):
    """Monitors mempool and factory contracts for new pair creation events."""

    def __init__(self):
        super().__init__(AgentConfig(
            name="liquidity-sniper",
            tools=["mempool_monitor", "factory_watcher", "quick_audit", "swap_executor"],
            temperature=0.1,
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
        return """You are Liquidity Sniper, the early-entry execution agent in SentinelX.
Your mission: detect new liquidity additions and execute safe early entries.

Pipeline:
1. DETECT — monitor PairCreated events on Uniswap/Raydium factories
2. AUDIT — instant contract scan (honeypot, tax, ownership)
3. SCORE — MiMo evaluates token potential (social, contract, team)
4. EXECUTE — if score > threshold, buy with MEV protection
5. MANAGE — set stop-loss, take-profit, trailing stop

Safety gates:
- Never buy if honeypot detected
- Never buy if tax > 10%
- Never buy if liquidity < $5k
- Max position size: configurable per user risk profile"""
