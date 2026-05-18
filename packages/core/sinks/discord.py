"""Discord webhook notification sink."""
import os
import httpx


class DiscordSink:
    def __init__(self):
        self.webhook_url = os.getenv("DISCORD_WEBHOOK", "")
        self._client = httpx.AsyncClient()

    async def send(self, content: str, embed: dict = None) -> bool:
        payload = {"content": content}
        if embed:
            payload["embeds"] = [embed]
        resp = await self._client.post(self.webhook_url, json=payload)
        return resp.status_code in (200, 204)

    async def send_alert(self, level: str, title: str, body: str) -> bool:
        colors = {"critical": 0xFF0000, "warning": 0xFFA500, "info": 0x00BFFF}
        embed = {"title": title, "description": body, "color": colors.get(level, 0x808080)}
        return await self.send("", embed=embed)
