"""Sentiment Oracle — real-time market sentiment analysis powered by MiMo."""
from typing import Any, AsyncGenerator
from .base import BaseAgent, AgentConfig


class SentimentOracleAgent(BaseAgent):
    """Aggregates and scores market sentiment from multiple data sources."""

    def __init__(self):
        super().__init__(AgentConfig(
            name="sentiment-oracle",
            tools=["twitter_stream", "reddit_scanner", "news_aggregator", "fear_greed_index"],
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
        return """You are Sentiment Oracle, the market psychology agent in SentinelX.
Your mission: quantify market sentiment and predict sentiment shifts.

Data sources:
- Crypto Twitter (KOL sentiment, mention velocity, engagement ratio)
- Reddit (r/cryptocurrency, r/defi, project-specific subs)
- News (CoinDesk, The Block, Decrypt — headline sentiment)
- On-chain (funding rates, long/short ratio, exchange flows)
- Fear & Greed Index (composite)

Output:
- Overall market sentiment: -100 (extreme fear) to +100 (extreme greed)
- Per-token sentiment with trend direction
- Sentiment divergence alerts (price up but sentiment down = warning)
- Predicted sentiment shift (leading indicators)"""
