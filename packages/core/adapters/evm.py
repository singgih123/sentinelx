"""EVM Chain Adapter — Ethereum, Base, Arbitrum, BSC."""
import os
from typing import Any
from web3 import Web3, AsyncWeb3
from web3.middleware import geth_poa_middleware


CHAIN_CONFIG = {
    "ethereum": {"rpc_env": "ETH_RPC", "chain_id": 1, "explorer": "https://etherscan.io"},
    "base": {"rpc_env": "BASE_RPC", "chain_id": 8453, "explorer": "https://basescan.org"},
    "arbitrum": {"rpc_env": "ARB_RPC", "chain_id": 42161, "explorer": "https://arbiscan.io"},
    "bsc": {"rpc_env": "BSC_RPC", "chain_id": 56, "explorer": "https://bscscan.com"},
}


class EVMAdapter:
    """Unified adapter for all EVM-compatible chains."""

    def __init__(self, chain: str = "ethereum"):
        if chain not in CHAIN_CONFIG:
            raise ValueError(f"Unsupported chain: {chain}. Use: {list(CHAIN_CONFIG.keys())}")
        self.chain = chain
        self.config = CHAIN_CONFIG[chain]
        rpc_url = os.getenv(self.config["rpc_env"], "")
        self.w3 = Web3(Web3.HTTPProvider(rpc_url))
        if chain in ("base", "bsc", "arbitrum"):
            self.w3.middleware_onion.inject(geth_poa_middleware, layer=0)

    async def get_balance(self, address: str) -> dict:
        balance_wei = self.w3.eth.get_balance(address)
        return {
            "chain": self.chain,
            "address": address,
            "balance_wei": balance_wei,
            "balance_eth": self.w3.from_wei(balance_wei, "ether"),
        }

    async def get_token_balance(self, token: str, wallet: str) -> dict:
        erc20_abi = [{"constant": True, "inputs": [{"name": "_owner", "type": "address"}], "name": "balanceOf", "outputs": [{"name": "balance", "type": "uint256"}], "type": "function"}, {"constant": True, "inputs": [], "name": "decimals", "outputs": [{"name": "", "type": "uint8"}], "type": "function"}, {"constant": True, "inputs": [], "name": "symbol", "outputs": [{"name": "", "type": "string"}], "type": "function"}]
        contract = self.w3.eth.contract(address=Web3.to_checksum_address(token), abi=erc20_abi)
        balance = contract.functions.balanceOf(Web3.to_checksum_address(wallet)).call()
        decimals = contract.functions.decimals().call()
        symbol = contract.functions.symbol().call()
        return {"token": symbol, "balance_raw": balance, "balance": balance / (10 ** decimals), "chain": self.chain}

    async def estimate_gas(self, tx: dict) -> int:
        return self.w3.eth.estimate_gas(tx)

    async def get_gas_price(self) -> dict:
        gas = self.w3.eth.gas_price
        return {"chain": self.chain, "gas_price_gwei": self.w3.from_wei(gas, "gwei")}

    async def send_transaction(self, tx: dict, private_key: str) -> str:
        signed = self.w3.eth.account.sign_transaction(tx, private_key)
        tx_hash = self.w3.eth.send_raw_transaction(signed.raw_transaction)
        return tx_hash.hex()
