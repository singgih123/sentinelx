"""Tests for On-Chain Task Protocol."""
import pytest
from packages.core.protocol import TaskState
from packages.core.protocol.executor import TransactionTask


def test_task_state_enum():
    assert TaskState.PENDING == "pending"
    assert TaskState.COMPLETED == "completed"
    assert TaskState.FAILED == "failed"
    assert TaskState.REJECTED == "rejected"


def test_transaction_task_creation():
    task = TransactionTask(
        id="test-1",
        chain="ethereum",
        action="swap",
        params={"to": "0x1234", "value": 1000},
    )
    assert task.state == TaskState.PENDING
    assert task.tx_hash is None
    assert task.error is None


def test_transaction_task_no_target():
    task = TransactionTask(
        id="test-2",
        chain="ethereum",
        action="transfer",
        params={},
    )
    assert task.params.get("to") is None
