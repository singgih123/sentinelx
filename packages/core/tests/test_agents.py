"""Tests for SentinelX agent swarm."""
import pytest
from packages.core.agents.base import AgentConfig, BaseAgent, AgentMessage


def test_agent_config_defaults():
    config = AgentConfig(name="test-agent")
    assert config.model == "mimo-v2.5-pro"
    assert config.temperature == 0.3
    assert config.max_tokens == 4096
    assert len(config.chains) == 5


def test_agent_config_custom():
    config = AgentConfig(
        name="custom",
        model="mimo-v2.5-lite",
        temperature=0.1,
        chains=["ethereum", "base"],
    )
    assert config.model == "mimo-v2.5-lite"
    assert len(config.chains) == 2


def test_agent_message():
    msg = AgentMessage(role="user", content="scan alpha")
    assert msg.role == "user"
    assert msg.metadata == {}


def test_all_agents_importable():
    from packages.core.agents import (
        AlphaHunterAgent,
        RiskSentinelAgent,
        YieldOptimizerAgent,
        MEVGuardianAgent,
        NarrativeTrackerAgent,
        WhaleStalkerAgent,
        PortfolioRebalancerAgent,
        ContractAuditorAgent,
        LiquiditySniperAgent,
        SentimentOracleAgent,
    )
    assert AlphaHunterAgent is not None
    assert RiskSentinelAgent is not None
    assert YieldOptimizerAgent is not None
