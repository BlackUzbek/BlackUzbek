"""Telegram channel post link auto-editor.

When a post is published to a connected channel, this bot rewrites the message
(or caption) and appends/updates a footer link.

Requirements:
- Python 3.10+
- aiogram 3.x

Env vars:
- BOT_TOKEN: Telegram bot token
- FOOTER_LINK_TEXT: visible anchor text (default: "👉 Batafsil")
- FOOTER_LINK_URL: URL inserted under each post
"""

from __future__ import annotations

import asyncio
import os
import re

from aiogram import Bot, Dispatcher, F
from aiogram.enums import ParseMode
from aiogram.types import Message

FOOTER_LINK_TEXT = os.getenv("FOOTER_LINK_TEXT", "👉 Batafsil")
FOOTER_LINK_URL = os.getenv("FOOTER_LINK_URL", "https://t.me/your_channel")

# Marker to detect and replace existing auto footer.
FOOTER_MARKER = "<!--AUTO_LINK_FOOTER-->"


def build_footer() -> str:
    return f"\n\n{FOOTER_MARKER}\n<a href=\"{FOOTER_LINK_URL}\">{FOOTER_LINK_TEXT}</a>"


def upsert_footer(content: str) -> str:
    """Append footer if absent, or replace previous bot footer if present."""
    # Remove previous footer block if message was already edited by this bot.
    content = re.sub(
        rf"\n\n{re.escape(FOOTER_MARKER)}\n<a href=\".*?\">.*?</a>$",
        "",
        content,
        flags=re.DOTALL,
    )
    return f"{content.rstrip()}{build_footer()}"


async def on_channel_post(message: Message, bot: Bot) -> None:
    """Handle new channel post and update text/caption footer link."""
    # Channel post can have text, caption, media, or service content.
    if message.text:
        updated_text = upsert_footer(message.html_text or message.text)
        await bot.edit_message_text(
            chat_id=message.chat.id,
            message_id=message.message_id,
            text=updated_text,
            parse_mode=ParseMode.HTML,
            disable_web_page_preview=True,
        )
    elif message.caption:
        updated_caption = upsert_footer(message.html_caption or message.caption)
        await bot.edit_message_caption(
            chat_id=message.chat.id,
            message_id=message.message_id,
            caption=updated_caption,
            parse_mode=ParseMode.HTML,
        )


async def main() -> None:
    token = os.getenv("BOT_TOKEN")
    if not token:
        raise RuntimeError("BOT_TOKEN env var is required")

    bot = Bot(token=token, parse_mode=ParseMode.HTML)
    dp = Dispatcher()

    dp.channel_post.register(on_channel_post, F.chat.type == "channel")

    await dp.start_polling(bot)


if __name__ == "__main__":
    asyncio.run(main())
