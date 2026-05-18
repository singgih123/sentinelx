"""DexScreener Adapter — real-time DEX data across all chains."""
import httpx
from typing import Any


class DexScreenerAdapter:
    """Fetches live token/pair data from DexScreener API."""

    BASE_URL = "https://api.dexscreener.com/latest"

    def __init__(self):
        self._client = httpx.AsyncClient(timeout=15.0)

    async def get_pair(self, chain: str, pair_address: str) -> dict:
        resp = await self._client.get(f"{self.BASE_URL}/dex/pairs/{chain}/{pair_address}")
        resp.raise_for_status()
        return resp.json().get("pair", {})

    async def search_tokens(self, query: str) -> list[dict]:
        resp = await self._client.get(f"{self.BASE_URL}/dex/search", params={"q": query})
        resp.raise_for_status()
        return resp.json().get("pairs", [])

    async def get_trending(self, chain: str = None) -> list[dict]:
        url = f"{self.BASE_URL}/dex/tokens/trending"
        if chain:
            url += f"/{chain}"
        resp = await self._client.get(url)
        resp.raise_for_status()
        return resp.json().get("pairs", [])[:20]

    async def get_new_pairs(self, chain: str) -> list[dict]:
        resp = await self._client.get(f"{self.BASE_URL}/dex/pairs/{chain}", params={"sort": "pairAge", "order": "asc"})
        resp.raise_for_status()
        return resp.json().get("pairs", [])[:50]

    async def close(self):
        await self._client.aclose()
