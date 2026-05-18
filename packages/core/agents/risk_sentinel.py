"""Risk Sentinel — real-time threat detection and portfolio risk scoring."""
from typing import Any, AsyncGenerator
from .base import BaseAgent, AgentConfig


class RiskSentinelAgent(BaseAgent):
    """Monitors positions for rug pulls, exploits, depegs, and liquidation risk."""

    def __init__(self):
        super().__init__(AgentConfig(
            name="risk-sentinel",
            tools=["contract_scanner", "exploit_db", "price_feed", "liquidity_monitor"],
            temperature=0.1,
        ))

    async def execute(self, task: str, context: dict[str, Any] = {}) -> str:
        messages = [
            {"role": "system", "content": self._system_prompt()},
            {"role": "user", "content": task},
        ]
        result = await self.call_mimo(messages, tools=self._get_tools())
        return result["choices"][0]["message"]["content"]

    async def stream(self, task: str, context: dict[str, Any] = {}) -> AsyncGenerator[str, None]:
        messages = [
            {"role": "system", "content": self._system_prompt()},
            {"role": "user", "content": task},
        ]
        async for chunk in self.call_mimo_stream(messages):
            yield chunk

    def _system_prompt(self) -> str:
        return """You are Risk Sentinel, the security layer of SentinelX.
Your mission: protect user capital by detecting threats in real-time.

Threat categories:
1. Rug Pull Detection — ownership renounced? liquidity locked? mint function?
2. Exploit Monitoring — known vulnerability patterns, flash loan vectors
3. Depeg Risk — stablecoin/LST deviation from peg
4. Liquidation Risk — health factor monitoring across lending protocols
5. Smart Contract Risk — proxy upgrades, admin key changes, suspicious txs

Risk scoring: 0 (safe) to 100 (critical danger)
Alert threshold: >= 70 triggers immediate notification."""

    def _get_tools(self) -> list[dict]:
        return [
            {
                "type": "function",
                "function": {
                    "name": "scan_contract",
                    "description": "Deep scan a smart contract for vulnerabilities and red flags",
                    "parameters": {
                        "type": "object",
                        "properties": {
                            "address": {"type": "string"},
                            "chain": {"type": "string"},
                        },
                        "required": ["address", "chain"],
                    },
                },
            },
        ]
