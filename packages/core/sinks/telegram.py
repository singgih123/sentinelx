"""Telegram notification sink."""
import os
import httpx


class TelegramSink:
    def __init__(self):
        self.token = os.getenv("TELEGRAM_BOT_TOKEN", "")
        self.base_url = f"https://api.telegram.org/bot{self.token}"
        self._client = httpx.AsyncClient()

    async def send(self, chat_id: str, message: str, parse_mode: str = "Markdown") -> bool:
        resp = await self._client.post(f"{self.base_url}/sendMessage", json={"chat_id": chat_id, "text": message, "parse_mode": parse_mode})
        return resp.status_code == 200

    async def send_alert(self, chat_id: str, level: str, title: str, body: str) -> bool:
        emoji = {"critical": "🚨", "warning": "⚠️", "info": "ℹ️"}.get(level, "📌")
        msg = f"{emoji} *{title}*\n\n{body}"
        return await self.send(chat_id, msg)
