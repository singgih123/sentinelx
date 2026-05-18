"""Tests for MiMo Router."""
import pytest
from packages.core.router import MiMoRouter, RouterConfig


def test_router_config_defaults():
    config = RouterConfig()
    assert config.primary_model == "mimo-v2.5-pro"
    assert config.fallback_model == "mimo-v2.5-lite"
    assert config.max_retries == 3


def test_router_model_selection():
    router = MiMoRouter()
    # High complexity tasks should use reasoning model
    model = router._select_model("audit this contract for vulnerabilities", "auto")
    assert model == "mimo-v2.5-pro"
    # Low complexity tasks should use fast model
    model = router._select_model("get price of ETH", "auto")
    assert model == "mimo-v2.5-lite"


def test_router_explicit_complexity():
    router = MiMoRouter()
    model = router._select_model("anything", "high")
    assert model == "mimo-v2.5-pro"
    model = router._select_model("anything", "low")
    assert model == "mimo-v2.5-lite"
