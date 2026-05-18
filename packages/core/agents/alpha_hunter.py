"""Alpha Hunter — discovers early-stage token opportunities across 5 chains."""
from typing import Any, AsyncGenerator
from .base import BaseAgent, AgentConfig


class AlphaHunterAgent(BaseAgent):
    """Scans DEXs, social signals, and on-chain data to find alpha before the crowd."""

    def __init__(self):
        super().__init__(AgentConfig(
            name="alpha-hunter",
            tools=["dexscreener", "defillama", "twitter_search", "on_chain_scan"],
            temperature=0.2,
        ))

    async def execute(self, task: str, context: dict[str, Any] = {}) -> str:
        chain = context.get("chain", "all")
        messages = [
            {"role": "system", "content": self._system_prompt(chain)},
            {"role": "user", "content": task},
        ]
        result = await self.call_mimo(messages, tools=self._get_tools())
        return result["choices"][0]["message"]["content"]

    async def stream(self, task: str, context: dict[str, Any] = {}) -> AsyncGenerator[str, None]:
        chain = context.get("chain", "all")
        messages = [
            {"role": "system", "content": self._system_prompt(chain)},
            {"role": "user", "content": task},
        ]
        async for chunk in self.call_mimo_stream(messages):
            yield chunk

    def _system_prompt(self, chain: str) -> str:
        return f"""You are Alpha Hunter, a DeFi intelligence agent in the SentinelX network.
Your mission: discover high-potential tokens BEFORE they trend.

Active chains: {chain}
Data sources: DexScreener, DefiLlama, on-chain transfers, social sentiment.

Scoring criteria:
- Liquidity depth & growth rate
- Smart money inflows (whale wallets)
- Social momentum (mentions velocity)
- Contract safety (honeypot check, audit status)
- Token distribution (top holders concentration)

Output format: structured JSON with confidence score 0-100."""

    def _get_tools(self) -> list[dict]:
        return [
            {
                "type": "function",
                "function": {
                    "name": "scan_dexscreener",
                    "description": "Scan DexScreener for new pairs and trending tokens",
                    "parameters": {
                        "type": "object",
                        "properties": {
                            "chain": {"type": "string", "enum": ["ethereum", "base", "solana", "arbitrum", "bsc"]},
                            "min_liquidity": {"type": "number", "default": 10000},
                            "max_age_hours": {"type": "integer", "default": 24},
                        },
                        "required": ["chain"],
                    },
                },
            },
            {
                "type": "function",
                "function": {
                    "name": "check_smart_money",
                    "description": "Check if smart money wallets are accumulating a token",
                    "parameters": {
                        "type": "object",
                        "properties": {
                            "token_address": {"type": "string"},
                            "chain": {"type": "string"},
                        },
                        "required": ["token_address", "chain"],
                    },
                },
            },
        ]
