"""Base agent class for SentinelX agent swarm."""
from abc import ABC, abstractmethod
from typing import Any, AsyncGenerator
from pydantic import BaseModel
import httpx


class AgentConfig(BaseModel):
    name: str
    model: str = "mimo-v2.5-pro"
    temperature: float = 0.3
    max_tokens: int = 4096
    chains: list[str] = ["ethereum", "base", "solana", "arbitrum", "bsc"]
    tools: list[str] = []


class AgentMessage(BaseModel):
    role: str
    content: str
    metadata: dict[str, Any] = {}


class BaseAgent(ABC):
    """Base class for all SentinelX agents."""

    def __init__(self, config: AgentConfig):
        self.config = config
        self._client = httpx.AsyncClient(timeout=30.0)
        self._history: list[AgentMessage] = []

    @abstractmethod
    async def execute(self, task: str, context: dict[str, Any] = {}) -> str:
        """Execute the agent's primary task."""
        ...

    @abstractmethod
    async def stream(self, task: str, context: dict[str, Any] = {}) -> AsyncGenerator[str, None]:
        """Stream the agent's response."""
        ...

    async def call_mimo(self, messages: list[dict], tools: list[dict] = None) -> dict:
        """Call MiMo V2.5 Pro API."""
        import os
        payload = {
            "model": self.config.model,
            "messages": messages,
            "temperature": self.config.temperature,
            "max_tokens": self.config.max_tokens,
            "stream": False,
        }
        if tools:
            payload["tools"] = tools

        resp = await self._client.post(
            f"{os.getenv('MIMO_ENDPOINT', 'https://api.xiaomimimo.com/v1')}/chat/completions",
            headers={
                "Authorization": f"Bearer {os.getenv('MIMO_API_KEY')}",
                "Content-Type": "application/json",
            },
            json=payload,
        )
        resp.raise_for_status()
        return resp.json()

    async def call_mimo_stream(self, messages: list[dict]) -> AsyncGenerator[str, None]:
        """Stream from MiMo V2.5 Pro API."""
        import os
        async with self._client.stream(
            "POST",
            f"{os.getenv('MIMO_ENDPOINT', 'https://api.xiaomimimo.com/v1')}/chat/completions",
            headers={
                "Authorization": f"Bearer {os.getenv('MIMO_API_KEY')}",
                "Content-Type": "application/json",
            },
            json={
                "model": self.config.model,
                "messages": messages,
                "temperature": self.config.temperature,
                "max_tokens": self.config.max_tokens,
                "stream": True,
            },
        ) as resp:
            async for line in resp.aiter_lines():
                if line.startswith("data: ") and line != "data: [DONE]":
                    import json
                    chunk = json.loads(line[6:])
                    delta = chunk["choices"][0].get("delta", {})
                    if content := delta.get("content"):
                        yield content

    async def close(self):
        await self._client.aclose()
