"""MiMo Router — routes tasks to optimal MiMo model variant."""
import os
from typing import Any
from pydantic import BaseModel
import httpx


class RouterConfig(BaseModel):
    primary_model: str = "mimo-v2.5-pro"
    fallback_model: str = "mimo-v2.5-lite"
    reasoning_model: str = "mimo-v2.5-pro"
    fast_model: str = "mimo-v2.5-lite"
    endpoint: str = "https://api.xiaomimimo.com/v1"
    max_retries: int = 3
    timeout: float = 30.0


class MiMoRouter:
    """Routes requests to the optimal MiMo model based on task complexity."""

    def __init__(self, config: RouterConfig = None):
        self.config = config or RouterConfig()
        self._client = httpx.AsyncClient(timeout=self.config.timeout)

    async def route(self, task: str, complexity: str = "auto") -> dict:
        """Route a task to the appropriate model."""
        model = self._select_model(task, complexity)
        return await self._call(model, task)

    def _select_model(self, task: str, complexity: str) -> str:
        if complexity == "high" or any(kw in task.lower() for kw in [
            "audit", "analyze contract", "risk assessment", "strategy"
        ]):
            return self.config.reasoning_model
        elif complexity == "low" or any(kw in task.lower() for kw in [
            "price", "balance", "status", "list"
        ]):
            return self.config.fast_model
        return self.config.primary_model

    async def _call(self, model: str, task: str, attempt: int = 0) -> dict:
        try:
            resp = await self._client.post(
                f"{self.config.endpoint}/chat/completions",
                headers={
                    "Authorization": f"Bearer {os.getenv('MIMO_API_KEY')}",
                    "Content-Type": "application/json",
                },
                json={
                    "model": model,
                    "messages": [{"role": "user", "content": task}],
                    "stream": False,
                },
            )
            resp.raise_for_status()
            return resp.json()
        except httpx.HTTPStatusError as e:
            if attempt < self.config.max_retries and model != self.config.fallback_model:
                return await self._call(self.config.fallback_model, task, attempt + 1)
            raise

    async def close(self):
        await self._client.aclose()
