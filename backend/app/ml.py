"""Haqiqiy AI moduli — neyron semantik model (Hugging Face) + gibrid signal.

Model: intfloat/multilingual-e5-small (ko'p tilli, o'zbek/rus/ingliz).
Strategiya: e5 semantik o'xshashlik + domen kalit so'z kuchaytirgich (boost).
Bu paraphrase'ni ham tushunadi (semantik), domen terminlarida esa aniq (boost).
Model birinchi marta yuklanadi (~470MB), keyin offline ishlaydi.
"""
from __future__ import annotations

import logging
import threading

logger = logging.getLogger(__name__)

_MODEL_NAME = "intfloat/multilingual-e5-small"
_model = None
_lock = threading.Lock()
_load_failed = False

# Xizmat tavsiflari — tabiiy o'zbekcha jumlalar (e5 uchun)
_SERVICE_DESC = {
    1: "Santexnika muammosi: kran, suv quvuri, truba, vanna, unitaz, smesitel oqishi yoki buzilishi, suv toshishi, kanalizatsiya, isitish radiatori.",
    2: "Elektr muammosi: chiroq, svet, lampa, rozetka, sim, tok yo'qligi, yorug'lik o'chishi, qisqa tutashuv, avtomat, elektr ta'mirlash.",
    3: "Konditsioner muammosi: xona issiq yoki sovuq, sovutadigan moslama ishlamaydi, freon, split tizim, konditsioner ta'mirlash.",
    4: "Tozalash xizmati: uy yoki ofis tozalash, chang, kir, yuvish, generik tozalik.",
    5: "Avtomobil servisi: mashina, dvigatel, moy almashtirish, tormoz, rul, akkumulyator, avto ta'mirlash.",
    6: "Mebel xizmati: mebel yig'ish, shkaf, stol, divan o'rnatish va montaj.",
}

# Domen kalit so'zlari (boost uchun) — keng
_KW = {
    1: ["kran", "suv", "oq", "quvur", "truba", "santex", "vanna", "unitaz", "smesitel", "kanalizatsiya", "radiator", "isitish", "nam", "toshib", "bosib"],
    2: ["elektr", "svet", "rozetka", "lampa", "chiroq", "sim", "provod", "yorug", "yoruq", "tok", "qorong", "yonmay", "ochib", "o'chib", "avtomat"],
    3: ["konditsioner", "konde", "sovut", "sovuq", "issiq", "freon", "split", "havo"],
    4: ["tozala", "cleaning", "chang", "yuvish", "tozalik", "kir"],
    5: ["avto", "mashina", "dvigatel", "moy", "rul", "tormoz", "akkumulyator", "motor"],
    6: ["mebel", "shkaf", "yig", "stol", "divan", "montaj", "javon"],
}

_URGENT = ["shoshilinch", "tez", "hozir", "darhol", "favqulodda", "zudlik", "tezda", "zarur", "toshib", "bosib", "favqulod"]

# Chatbot intent bazasi
_KB = [
    ("daromad", "daromad pul tushum foyda qancha pul ishladik moliyaviy"),
    ("ustalar", "usta ustalar bandlik yuklama kim band kim bosh eng yaxshi usta samarali"),
    ("xizmat", "qaysi xizmat foydali yo'nalish eng ko'p daromad santexnika elektrika"),
    ("prognoz", "prognoz kelajak kelgusi oy bashorat daromad oshadimi o'sish"),
    ("komissiya", "komissiya foiz platforma to'lovi besh foiz"),
    ("salom", "salom assalom hayrli kun qalaysiz yaxshimisiz"),
]


def _ensure_model():
    global _model, _load_failed
    if _model is not None or _load_failed:
        return _model
    with _lock:
        if _model is None and not _load_failed:
            try:
                from sentence_transformers import SentenceTransformer
                _model = SentenceTransformer(_MODEL_NAME)
            except Exception as e:  # noqa: BLE001
                logger.warning("Neyron model yuklanmadi, kalit-so'z fallback ishlatiladi: %s", e)
                _load_failed = True
    return _model


_svc_emb = None
_kb_emb = None


def _cache(m):
    global _svc_emb, _kb_emb
    if _svc_emb is None:
        ids = list(_SERVICE_DESC.keys())
        passages = ["passage: " + _SERVICE_DESC[i] for i in ids]
        _svc_emb = (ids, m.encode(passages, normalize_embeddings=True))
        _kb_emb = ([k for k, _ in _KB], m.encode(["passage: " + v for _, v in _KB], normalize_embeddings=True))


def is_ready() -> bool:
    return _ensure_model() is not None


def detect_service(text: str):
    """Gibrid: e5 semantik o'xshashlik + domen kalit so'z boost."""
    m = _ensure_model()
    if m is None:
        return None
    import numpy as np

    _cache(m)
    t = text.lower()
    q = m.encode(["query: " + text], normalize_embeddings=True)
    ids, embs = _svc_emb
    sims = embs @ q[0]

    final = []
    for idx, sid in enumerate(ids):
        hits = sum(1 for w in _KW[sid] if w in t)
        boost = min(0.25, hits * 0.12)
        final.append(float(sims[idx]) + boost)

    best = int(np.argmax(final))
    score = final[best]
    shoshilinch = any(w in t for w in _URGENT)
    return {
        "xizmat_id": ids[best] if score >= 0.78 else None,  # e5 sim odatda ~0.75+
        "score": round(min(1.0, score), 3),
        "shoshilinch": shoshilinch,
    }


def match_intent(text: str):
    """Chatbot semantik niyat + kalit so'z boost."""
    m = _ensure_model()
    if m is None:
        return None
    import numpy as np

    _cache(m)
    q = m.encode(["query: " + text], normalize_embeddings=True)
    keys, embs = _kb_emb
    sims = embs @ q[0]
    best = int(np.argmax(sims))
    return {"intent": keys[best], "score": round(float(sims[best]), 3)}
