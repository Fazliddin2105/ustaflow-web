"""Haqiqiy generativ LLM moduli — g4f (gpt4free) orqali.

Bepul ommaviy providerlar (API kalitsiz). Bir nechta provider ketma-ket
sinab ko'riladi, timeout va xatolikda keyingisiga o'tadi. Hammasi ishlamasa
None qaytaradi (chaqiruvchi tomon o'z fallback javobini beradi).
"""
from __future__ import annotations

import concurrent.futures

_PROVIDERS = ["Yqcloud", "WeWordle", "Free2GPT", "DDG", "PollinationsAI", "Blackbox"]
_TIMEOUT = 25  # sekund (har bir so'rov uchun umumiy)


def _call_provider(name: str, messages: list[dict]) -> str | None:
    import g4f.Provider as P
    from g4f.client import Client

    prov = getattr(P, name, None)
    if prov is None:
        return None
    client = Client(provider=prov)
    resp = client.chat.completions.create(model="", messages=messages)
    text = (resp.choices[0].message.content or "").strip()
    return text or None


def generate(messages: list[dict]) -> str | None:
    """LLM javobi. Ishlamasa None."""
    for name in _PROVIDERS:
        try:
            with concurrent.futures.ThreadPoolExecutor(max_workers=1) as ex:
                fut = ex.submit(_call_provider, name, messages)
                text = fut.result(timeout=_TIMEOUT)
            if text and len(text) > 1:
                return text
        except Exception:  # noqa: BLE001 — provider beqaror, keyingisiga o'tamiz
            continue
    return None


def is_ready() -> bool:
    """Eng kamida bitta provider javob beradimi (yengil tekshiruv)."""
    out = generate([{"role": "user", "content": "ping"}])
    return out is not None
