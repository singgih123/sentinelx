"""DefiLlama Adapter — TVL, yields, and protocol data."""
import httpx
from typing import Any


class DefiLlamaAdapter:
    """Fetches DeFi protocol data from DefiLlama API."""

    BASE_URL = "https://api.llama.fi"
    YIELDS_URL = "https://yields.llama.fi"

    def __init__(self):
        self._client = httpx.AsyncClient(timeout=15.0)

    async def get_protocols(self) -> list[dict]:
        resp = await self._client.get(f"{self.BASE_URL}/protocols")
        resp.raise_for_status()
        return resp.json()

    async def get_protocol(self, slug: str) -> dict:
        resp = await self._client.get(f"{self.BASE_URL}/protocol/{slug}")
        resp.raise_for_status()
        return resp.json()

    async def get_tvl_chain(self, chain: str) -> dict:
        resp = await self._client.get(f"{self.BASE_URL}/v2/chains")
        resp.raise_for_status()
        chains = resp.json()
        return next((c for c in chains if c["name"].lower() == chain.lower()), {})

    async def get_yields(self, chain: str = None) -> list[dict]:
        resp = await self._client.get(f"{self.YIELDS_URL}/pools")
        resp.raise_for_status()
        pools = resp.json().get("data", [])
        if chain:
            pools = [p for p in pools if p.get("chain", "").lower() == chain.lower()]
        return sorted(pools, key=lambda x: x.get("apy", 0), reverse=True)[:50]

    async def get_stablecoins(self) -> list[dict]:
        resp = await self._client.get(f"{self.BASE_URL}/stablecoins")
        resp.raise_for_status()
        return resp.json().get("peggedAssets", [])

    async def close(self):
        await self._client.aclose()
