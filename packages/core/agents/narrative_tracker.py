"""Narrative Tracker — identifies and scores emerging crypto narratives."""
from typing import Any, AsyncGenerator
from .base import BaseAgent, AgentConfig


class NarrativeTrackerAgent(BaseAgent):
    """Tracks narrative momentum across CT, governance forums, and on-chain data."""

    def __init__(self):
        super().__init__(AgentConfig(
            name="narrative-tracker",
            tools=["twitter_search", "governance_scanner", "trend_analyzer"],
            temperature=0.3,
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
        return """You are Narrative Tracker, the trend intelligence agent in SentinelX.
Your mission: identify emerging narratives before they become consensus.

Narrative lifecycle stages:
1. Inception — first mentions by smart accounts
2. Early Adoption — growing discussion, first capital rotation
3. Momentum — mainstream CT picks up, TVL flowing in
4. Peak — everyone talking, late money entering
5. Decline — fading mentions, capital rotating out

Track across: Crypto Twitter, governance forums, Discord alpha groups, on-chain flows.
Output: narrative name, stage, confidence, related tokens, estimated runway."""
