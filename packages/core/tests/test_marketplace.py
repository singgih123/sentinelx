"""Tests for Agent Marketplace."""
import pytest
from packages.core.marketplace import AgentRegistry, AgentListing


def test_registry_builtin_agents():
    registry = AgentRegistry()
    agents = registry.list_agents()
    assert len(agents) == 10


def test_registry_filter_by_category():
    registry = AgentRegistry()
    alpha_agents = registry.list_agents(category="alpha")
    assert len(alpha_agents) == 2  # alpha-hunter + whale-stalker


def test_registry_get_agent():
    registry = AgentRegistry()
    agent = registry.get_agent("alpha-hunter")
    assert agent is not None
    assert agent.name == "Alpha Hunter"
    assert "ethereum" in agent.chains


def test_registry_register_new():
    registry = AgentRegistry()
    new_agent = AgentListing(
        id="gas-optimizer",
        name="Gas Optimizer",
        description="Optimizes gas usage",
        author="community",
        category="execution",
    )
    assert registry.register(new_agent) == True
    assert len(registry.list_agents()) == 11


def test_registry_duplicate_rejected():
    registry = AgentRegistry()
    duplicate = AgentListing(
        id="alpha-hunter",
        name="Duplicate",
        description="Should fail",
        author="test",
        category="alpha",
    )
    assert registry.register(duplicate) == False
