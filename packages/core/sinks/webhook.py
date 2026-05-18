"""Generic webhook notification sink."""
import httpx
from typing import Any


class WebhookSink:
    def __init__(self, url: str, headers: dict = None):
        self.url = url
        self.headers = headers or {"Content-Type": "application/json"}
        self._client = httpx.AsyncClient()

    async def send(self, payload: dict[str, Any]) -> bool:
        resp = await self._client.post(self.url, json=payload, headers=self.headers)
        return resp.status_code < 400
