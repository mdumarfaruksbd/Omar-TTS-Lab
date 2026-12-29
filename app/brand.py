"""The name and the credit line. Every screen, banner and page takes them from here."""

NAME = "Omar TTS Lab"
VERSION = "1.0.0"
CREDIT = ""
CHANNEL_NAME = "Telegram"
CHANNEL_URL = "https://t.me/umar2208"
REPO_URL = ""


def banner() -> str:
    line = "=" * 62
    return f"{line}\n  {NAME}  v{VERSION}\n  {CREDIT}\n  {CHANNEL_URL}\n{line}"

