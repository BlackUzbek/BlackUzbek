import re

TME_LINK_RE = re.compile(r"https?://t\.me/[^\s)]+", re.IGNORECASE)


def upsert_link_block(text: str, post_link: str, placeholder: str, label: str) -> str:
    link_line = f"{label}: {post_link}"

    if placeholder in text:
        return text.replace(placeholder, link_line)

    if TME_LINK_RE.search(text):
        return TME_LINK_RE.sub(post_link, text, count=1)

    if text.endswith("\n"):
        return f"{text}{link_line}"

    return f"{text}\n\n{link_line}"
