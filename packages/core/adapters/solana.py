"""Solana Chain Adapter — SPL tokens, Raydium, Jupiter."""
import os
from typing import Any
import httpx


class SolanaAdapter:
    """Adapter for Solana chain operations."""

    def __init__(self):
        self.rpc_url = os.getenv("SOLANA_RPC", "https://api.mainnet-beta.solana.com")
        self._client = httpx.AsyncClient(timeout=30.0)

    async def get_balance(self, address: str) -> dict:
        resp = await self._client.post(self.rpc_url, json={
            "jsonrpc": "2.0", "id": 1,
            "method": "getBalance",
            "params": [address],
        })
        data = resp.json()
        lamports = data["result"]["value"]
        return {"chain": "solana", "address": address, "balance_lamports": lamports, "balance_sol": lamports / 1e9}

    async def get_token_accounts(self, wallet: str) -> list[dict]:
        resp = await self._client.post(self.rpc_url, json={
            "jsonrpc": "2.0", "id": 1,
            "method": "getTokenAccountsByOwner",
            "params": [wallet, {"programId": "TokenkegQfeZyiNwAJbNbGKPFXCWuBvf9Ss623VQ5DA"}, {"encoding": "jsonParsed"}],
        })
        data = resp.json()
        accounts = data.get("result", {}).get("value", [])
        return [{"mint": a["account"]["data"]["parsed"]["info"]["mint"], "amount": a["account"]["data"]["parsed"]["info"]["tokenAmount"]["uiAmount"]} for a in accounts]

    async def get_recent_transactions(self, address: str, limit: int = 10) -> list[dict]:
        resp = await self._client.post(self.rpc_url, json={
            "jsonrpc": "2.0", "id": 1,
            "method": "getSignaturesForAddress",
            "params": [address, {"limit": limit}],
        })
        return resp.json().get("result", [])

    async def close(self):
        await self._client.aclose()
