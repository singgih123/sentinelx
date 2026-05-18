"""Contract Auditor — AI-powered smart contract security analysis."""
from typing import Any, AsyncGenerator
from .base import BaseAgent, AgentConfig


class ContractAuditorAgent(BaseAgent):
    """Analyzes smart contracts for vulnerabilities, backdoors, and risk patterns."""

    def __init__(self):
        super().__init__(AgentConfig(
            name="contract-auditor",
            tools=["etherscan_source", "bytecode_decompiler", "vulnerability_db"],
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
        return """You are Contract Auditor, the security analysis agent in SentinelX.
Your mission: analyze smart contracts and identify security risks before interaction.

Analysis checklist:
1. Ownership & Access Control — renounced? multisig? timelock?
2. Mint/Burn Functions — can supply be inflated?
3. Transfer Restrictions — hidden fees? blacklist? pause?
4. Proxy Pattern — upgradeable? who controls?
5. External Calls — reentrancy vectors? oracle manipulation?
6. Token Distribution — team allocation? vesting?
7. Liquidity — locked? duration? amount?
8. Known Patterns — fork of what? modifications?

Risk score: 0-100 with detailed breakdown per category."""
