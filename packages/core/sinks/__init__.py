"""Notification sinks — Telegram, Discord, Email, Webhook."""
from .telegram import TelegramSink
from .discord import DiscordSink
from .webhook import WebhookSink

__all__ = ["TelegramSink", "DiscordSink", "WebhookSink"]
