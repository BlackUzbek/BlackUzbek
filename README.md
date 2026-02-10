# Telegram kanal postidagi silkani bot orqali avtomatik tahrirlash

Quyidagi `telegram_auto_link_bot.py` skript kanalga joylangan har bir post ostiga bitta footer-link qo‘shadi yoki oldin bot qo‘shgan linkni yangilaydi.

## 1) O‘rnatish

```bash
python -m venv .venv
source .venv/bin/activate
pip install aiogram
```

## 2) Muhit o‘zgaruvchilari

```bash
export BOT_TOKEN="123456:ABC..."
export FOOTER_LINK_TEXT="👉 Batafsil"
export FOOTER_LINK_URL="https://t.me/sizning_kanal"
```

## 3) Ishga tushirish

```bash
python telegram_auto_link_bot.py
```

## 4) Muhim sozlama

- Bot kanalga **administrator** qilib qo‘shilishi kerak.
- Botda postlarni tahrirlash huquqi bo‘lishi kerak (`can_edit_messages`).

Shunda kanalga post tashlaganingizdan keyin bot avtomatik ravishda post ostidagi silkani o‘zi tahrirlaydi.
