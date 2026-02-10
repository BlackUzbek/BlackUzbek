# Telegram kanal posti uchun auto-silka bot

Bu loyiha kanalga post joylanganda xabarning pastidagi silka (havola)ni bot avtomatik tahrir qilishi uchun yozilgan.

## Nima qiladi?
- Kanalga yangi post tushsa, bot shu post uchun havola yasaydi:
  - Public kanal: `https://t.me/<kanal_username>/<message_id>`
  - Private kanal: `https://t.me/c/<internal_chat_id>/<message_id>`
- Agar matn/caption ichida `{AUTO_LINK}` bo'lsa, o'sha joyga havolani qo'yadi.
- Placeholder bo'lmasa:
  - agar matnda `t.me/...` havola topsa, birinchisini yangilaydi;
  - bo'lmasa, post oxiriga yangi satr qilib qo'shadi.

## O'rnatish
```bash
python -m venv .venv
source .venv/bin/activate
pip install -r requirements.txt
cp .env.example .env
```

`.env` ichiga o'zingizning bot tokeningizni yozing.

## Ishga tushirish
```bash
python bot.py
```

## Muhim sozlamalar
- Bot kanalga **admin** qilib qo'yilishi kerak.
- Botda **Edit messages** huquqi bo'lishi kerak.
- Agar har safar aynan bir joyni tahrirlamoqchi bo'lsangiz, post matniga/captionga `{AUTO_LINK}` yozib qo'ying.

## Misol
Post caption:
```text
Virusli va bakteriyali kasalliklar
{AUTO_LINK}
```

Bot tahrirlagandan keyin:
```text
Virusli va bakteriyali kasalliklar
Silka: https://t.me/your_channel/123
```
