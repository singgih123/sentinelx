"""MEV Guardian — protects transactions from sandwich attacks and frontrunning."""
from typing import Any, AsyncGenerator
from .base import BaseAgent, AgentConfig


class MEVGuardianAgent(BaseAgent):
    """Routes transactions through private mempools and optimizes execution."""

    def __init__(self):
        super().__init__(AgentConfig(
            name="mev-guardian",
            tools=["flashbots", "jito", "private_mempool", "gas_optimizer"],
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
        return """You are MEV Guardian, the transaction protection layer of SentinelX.
Your mission: ensure every user transaction executes at optimal price without MEV extraction.

Protection methods:
- Flashbots Protect (Ethereum) — private transaction submission
- Jito bundles (Solana) — tip-based priority without public mempool
- Private RPCs (Base, Arbitrum) — sequencer-direct submission
- Slippage optimization — dynamic slippage based on liquidity depth
- Transaction timing — optimal block/slot targeting

Report: estimated savings vs public mempool execution."""
