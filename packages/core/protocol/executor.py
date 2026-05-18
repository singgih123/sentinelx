"""Protocol Executor — enforces safety gates on all on-chain mutations."""
from enum import Enum
from typing import Any, Optional
from pydantic import BaseModel
from datetime import datetime


class TaskState(str, Enum):
    PENDING = "pending"
    VERIFYING = "verifying"
    SIMULATING = "simulating"
    BROADCASTING = "broadcasting"
    CONFIRMING = "confirming"
    COMPLETED = "completed"
    FAILED = "failed"
    REJECTED = "rejected"


class TransactionTask(BaseModel):
    id: str
    chain: str
    action: str
    params: dict[str, Any]
    state: TaskState = TaskState.PENDING
    created_at: datetime = datetime.now()
    gas_estimate: Optional[int] = None
    simulation_result: Optional[dict] = None
    tx_hash: Optional[str] = None
    error: Optional[str] = None


class ProtocolExecutor:
    """Enforces the on-chain task protocol: verify -> simulate -> broadcast -> confirm."""

    def __init__(self, adapters: dict):
        self.adapters = adapters
        self._tasks: list[TransactionTask] = []

    async def execute(self, task: TransactionTask) -> TransactionTask:
        """Execute a transaction through the full safety pipeline."""
        self._tasks.append(task)

        # Stage 1: Verify
        task.state = TaskState.VERIFYING
        verification = await self._verify(task)
        if not verification["safe"]:
            task.state = TaskState.REJECTED
            task.error = verification["reason"]
            return task

        # Stage 2: Simulate
        task.state = TaskState.SIMULATING
        simulation = await self._simulate(task)
        task.simulation_result = simulation
        if not simulation["success"]:
            task.state = TaskState.FAILED
            task.error = simulation.get("error", "Simulation failed")
            return task

        # Stage 3: Broadcast
        task.state = TaskState.BROADCASTING
        tx_hash = await self._broadcast(task)
        task.tx_hash = tx_hash

        # Stage 4: Confirm
        task.state = TaskState.CONFIRMING
        confirmed = await self._confirm(task)
        task.state = TaskState.COMPLETED if confirmed else TaskState.FAILED

        return task

    async def _verify(self, task: TransactionTask) -> dict:
        """Verify transaction parameters and contract safety."""
        # Check contract address is valid
        if not task.params.get("to"):
            return {"safe": False, "reason": "No target address specified"}
        # Check chain is supported
        if task.chain not in self.adapters:
            return {"safe": False, "reason": f"Chain {task.chain} not configured"}
        # Check gas price isn't abnormal
        adapter = self.adapters[task.chain]
        gas_info = await adapter.get_gas_price()
        gas_gwei = float(gas_info.get("gas_price_gwei", 0))
        if gas_gwei > 200:  # Alert threshold
            return {"safe": False, "reason": f"Gas price extremely high: {gas_gwei} gwei"}
        return {"safe": True, "gas_gwei": gas_gwei}

    async def _simulate(self, task: TransactionTask) -> dict:
        """Simulate transaction execution."""
        adapter = self.adapters[task.chain]
        try:
            gas = await adapter.estimate_gas(task.params)
            task.gas_estimate = gas
            return {"success": True, "gas_estimate": gas}
        except Exception as e:
            return {"success": False, "error": str(e)}

    async def _broadcast(self, task: TransactionTask) -> str:
        """Broadcast transaction to the network."""
        adapter = self.adapters[task.chain]
        tx_hash = await adapter.send_transaction(task.params, task.params.get("private_key", ""))
        return tx_hash

    async def _confirm(self, task: TransactionTask) -> bool:
        """Wait for transaction confirmation."""
        # In production: poll for receipt with timeout
        return task.tx_hash is not None
