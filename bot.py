import asyncio
import logging
from dataclasses import dataclass
from os import getenv
from typing import Optional

from aiogram import Bot, Dispatcher, F
from dotenv import load_dotenv

from link_utils import upsert_link_block
from aiogram.exceptions import TelegramBadRequest
from aiogram.types import Message


@dataclass
class Settings:
    token: str
    placeholder: str = "{AUTO_LINK}"
    link_label: str = "Kanal havolasi"

    @classmethod
    def from_env(cls) -> "Settings":
        token = getenv("BOT_TOKEN", "").strip()
        if not token:
            raise ValueError("BOT_TOKEN .env faylda kiritilishi shart")
        placeholder = getenv("LINK_PLACEHOLDER", "{AUTO_LINK}").strip() or "{AUTO_LINK}"
        link_label = getenv("LINK_LABEL", "Kanal havolasi").strip() or "Kanal havolasi"
        return cls(token=token, placeholder=placeholder, link_label=link_label)


def build_post_link(message: Message) -> Optional[str]:
    chat = message.chat
    if chat.username:
        return f"https://t.me/{chat.username}/{message.message_id}"

    chat_id = str(chat.id)
    if chat_id.startswith("-100"):
        return f"https://t.me/c/{chat_id[4:]}/{message.message_id}"

    return None


async def process_channel_post(message: Message, bot: Bot, settings: Settings) -> None:
    post_link = build_post_link(message)
    if not post_link:
        logging.info("Post havolasi yasalmadi: chat_id=%s", message.chat.id)
        return

    has_text = bool(message.text)
    has_caption = bool(message.caption)
    if not has_text and not has_caption:
        logging.info("Matn/caption yo'q, o'tkazib yuborildi: message_id=%s", message.message_id)
        return

    original = message.text if has_text else message.caption or ""
    updated = upsert_link_block(original, post_link, settings.placeholder, settings.link_label)
    if updated == original:
        return

    try:
        if has_text:
            await bot.edit_message_text(
                chat_id=message.chat.id,
                message_id=message.message_id,
                text=updated,
                entities=message.entities,
                disable_web_page_preview=True,
            )
        else:
            await bot.edit_message_caption(
                chat_id=message.chat.id,
                message_id=message.message_id,
                caption=updated,
                caption_entities=message.caption_entities,
            )
    except TelegramBadRequest as exc:
        logging.warning("Xabarni tahrirlashda xatolik: %s", exc)


async def main() -> None:
    logging.basicConfig(
        level=logging.INFO,
        format="%(asctime)s | %(levelname)s | %(message)s",
    )

    load_dotenv()
    settings = Settings.from_env()
    bot = Bot(token=settings.token)
    dp = Dispatcher()

    @dp.channel_post(F.chat.type == "channel")
    async def on_channel_post(message: Message) -> None:
        await process_channel_post(message, bot, settings)

    logging.info("Bot ishga tushdi")
    await dp.start_polling(bot)


if __name__ == "__main__":
    asyncio.run(main())
