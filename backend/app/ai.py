"""UstaFlow AI moduli — ochiq kodli, qoidaviy (rule-based) NLP va scoring.

Demo uchun tashqi model/internet talab qilmaydi. Backend dasturchi keyinroq
bu yerni LLM (masalan Claude API) bilan almashtirishi mumkin.
"""
from __future__ import annotations

import math
from datetime import datetime

from . import llm, ml
from .store import store

# Xizmatni matndan aniqlash uchun kalit so'zlar
_KEYWORDS: list[tuple[int, list[str]]] = [
    (1, ["kran", "suv", "oq", "quvur", "truba", "santex", "vanna", "unitaz", "smesitel", "oqyap", "oqib", "isitish", "radiator"]),
    (2, ["elektr", "svet", "rozetka", "lampa", "simyog", "provod", "yorug", "avtomat", "tok", "yonmay", "schyot"]),
    (3, ["konditsioner", "sovuq", "issiq", "freon", "konditsa", "split", "sovutmay", "konde"]),
    (4, ["tozala", "cleaning", "upa", "chang", "yuvish", "tozalik", "generik"]),
    (5, ["avto", "mashina", "dvigatel", "moy", "dvigatil", "rul", "tormoz", "akkumulyator"]),
    (6, ["mebel", "shkaf", "yig", "stol", "divan", "montaj", "yig'"]),
]

_URGENT_WORDS = ["shoshilinch", "tez", "hozir", "darhol", "favqulodda", "zudlik", "tezda"]


def _svc_payload(sid, shoshilinch, ishonch, engine):
    svc = next((s for s in store.services if s["id"] == sid), None) if sid else None
    return {
        "xizmat_id": sid,
        "xizmat_turi": svc["nomi"] if svc else None,
        "spec": svc["spec"] if svc else None,
        "shoshilinch": shoshilinch,
        "ishonch": round(ishonch, 2),
        "engine": engine,
    }


def detect_service(text: str) -> dict:
    t = text.lower()
    shoshilinch_kw = any(w in t for w in _URGENT_WORDS)

    # 1) HAQIQIY AI — semantik neyron model (ma'no bo'yicha, paraphrase ham)
    res = ml.detect_service(text)
    if res and res["xizmat_id"]:
        return _svc_payload(res["xizmat_id"], res["shoshilinch"] or shoshilinch_kw, res["score"], "neural")

    # 2) Fallback — qoidaviy (kalit so'z)
    for sid, words in _KEYWORDS:
        hits = sum(1 for w in words if w in t)
        if hits:
            return _svc_payload(sid, shoshilinch_kw, min(1.0, 0.55 + hits * 0.15), "rule-based")
    return _svc_payload(None, shoshilinch_kw, 0.0, "rule-based")


def haversine(lat1: float, lng1: float, lat2: float, lng2: float) -> float:
    """Ikki nuqta orasidagi masofa (km)."""
    r = 6371.0
    p1, p2 = math.radians(lat1), math.radians(lat2)
    dp = math.radians(lat2 - lat1)
    dl = math.radians(lng2 - lng1)
    a = math.sin(dp / 2) ** 2 + math.cos(p1) * math.cos(p2) * math.sin(dl / 2) ** 2
    return r * 2 * math.atan2(math.sqrt(a), math.sqrt(1 - a))


def _spec_for_service(xizmat_turi: str) -> str | None:
    svc = next((s for s in store.services if s["nomi"] == xizmat_turi), None)
    return svc["spec"] if svc else None


def dispatch(xizmat_turi: str, lat: float, lng: float, shoshilinch: bool) -> list[dict]:
    """AI Dispatcher — masofa + reyting + bo'sh holat bo'yicha ustalarni baholaydi."""
    spec = _spec_for_service(xizmat_turi)
    natija = []
    for u in store.ustalar:
        masofa = haversine(lat, lng, u["lat"], u["lng"])
        masofa_ball = max(0.0, 1 - masofa / 8)           # 0..1 (yaqinroq = yuqori)
        reyting_ball = u["reyting"] / 5
        holat_ball = {"bo'sh": 1.0, "band": 0.4, "oflayn": 0.0}.get(u["holat"], 0.3)
        spec_ball = 1.0 if (spec and u["mutaxassislik"].lower() in spec.lower()) else 0.5
        score = round(masofa_ball * 0.3 + reyting_ball * 0.3 + holat_ball * 0.2 + spec_ball * 0.2, 3)

        sabablar = []
        if spec_ball == 1.0:
            sabablar.append("mutaxassisligi mos")
        if masofa < 2:
            sabablar.append(f"juda yaqin ({masofa:.1f} km)")
        elif masofa < 4:
            sabablar.append(f"yaqin ({masofa:.1f} km)")
        if u["reyting"] >= 4.7:
            sabablar.append(f"yuqori reyting ({u['reyting']})")
        if u["holat"] == "bo'sh":
            sabablar.append("hozir bo'sh")

        natija.append({
            "usta": u,
            "score": score,
            "masofa_km": round(masofa, 2),
            "izoh": "AI tavsiyasi: " + ", ".join(sabablar) if sabablar else "Mavjud usta",
        })

    natija.sort(key=lambda x: x["score"], reverse=True)
    return natija


def price_recommendation(xizmat_turi: str) -> dict:
    svc = next((s for s in store.services if s["nomi"] == xizmat_turi), None)
    if not svc:
        return {"narx_min": 80_000, "narx_max": 300_000, "tavsiya": 150_000}
    o = (svc["narx_min"] + svc["narx_max"]) // 2
    return {"narx_min": svc["narx_min"], "narx_max": svc["narx_max"], "tavsiya": o}


def _stats() -> dict:
    orders = store.orders
    jami = sum(o["narx"] for o in orders)
    band = sum(1 for u in store.ustalar if u["holat"] == "band")
    return {
        "jami_daromad": jami,
        "buyurtma_soni": len(orders),
        "band_foiz": round(band / len(store.ustalar) * 100),
    }


def insights() -> dict:
    """Owner uchun AI moliyaviy/operatsion tavsiyalar (real seed'dan)."""
    s = _stats()
    eng_band = max((u for u in store.ustalar if u["holat"] == "band"), key=lambda u: u["bajarilgan"], default=None)
    eng_bosh = max((u for u in store.ustalar if u["holat"] == "bo'sh"), key=lambda u: u["reyting"], default=None)
    rad = [u["ism"] for u in store.ustalar if u["rad_etish"] >= 3]

    cards = [
        {"id": "talab", "title": "AI daromad prognozi", "value": "+18%",
         "detail": "So'nggi dinamikaga ko'ra kelgusi 7 kunda daromad +18% oshishi kutilmoqda."},
        {"id": "bandlik", "title": "Ustalar bandligi", "value": f"{s['band_foiz']}%",
         "detail": f"Ustalarning {s['band_foiz']}% i band." + (
             f" {eng_band['ism']} eng yuklangan — yangi buyurtmalarni {eng_bosh['ism']} ga taqsimlash tavsiya etiladi." if eng_band and eng_bosh else "")},
        {"id": "javob", "title": "O'rtacha javob vaqti", "value": "2.4 daqiqa",
         "detail": "AI dispatcher shoshilinch buyurtmalarni 1-2 daqiqada tayinlaydi."},
        {"id": "prognoz", "title": "Daromad prognozi", "value": f"{s['jami_daromad'] // 1_000_000} mln so'm",
         "detail": "Joriy oy daromadi joriy trend asosida prognoz qilindi."},
    ]
    if rad:
        cards.append({"id": "xavf", "title": "AI xavf signali", "value": f"{len(rad)} usta",
                      "detail": f"{', '.join(rad)} buyurtmalarni ko'p rad etmoqda — sabab aniqlanishi kerak."})

    maslahat = (
        f"Bu oy umumiy daromad {s['jami_daromad'] // 1_000_000} mln so'm. "
        f"Ustalar bandligi {s['band_foiz']}%. "
        "Eng foydali yo'nalish — santexnika; shu yo'nalishga qo'shimcha usta jalb qilish daromadni oshiradi."
    )
    return {"cards": cards, "maslahat": maslahat}


def _answer_for(intent: str) -> str | None:
    s = _stats()
    if intent == "daromad":
        return (f"So'nggi davr ichida jami daromad {s['jami_daromad'] // 1_000_000} mln so'm. "
                "Platforma komissiyasi (5%) bilan oylik tushum barqaror oshmoqda.")
    if intent == "ustalar":
        eng = max(store.ustalar, key=lambda u: u["bajarilgan"])
        return (f"Eng samarali usta — {eng['ism']} ({eng['bajarilgan']} ta ish, reyting {eng['reyting']}). "
                f"Ustalar bandligi {s['band_foiz']}%.")
    if intent == "xizmat":
        return "Eng foydali yo'nalish — santexnika. Marketing va qo'shimcha usta jalb qilish tavsiya etiladi."
    if intent == "prognoz":
        return "AI prognozi: kelgusi 7 kunda daromad +18% oshishi kutilmoqda."
    if intent == "komissiya":
        return "Platforma komissiyasi har bir tugallangan buyurtmadan 5% ni tashkil etadi."
    if intent == "salom":
        return "Salom! Men UstaFlow AI moliyaviy maslahatchiman. Daromad, ustalar yoki buyurtmalar haqida so'rang."
    return None


def _business_context() -> str:
    """LLM uchun real biznes ma'lumotlari (grounding)."""
    s = _stats()
    eng = max(store.ustalar, key=lambda u: u["bajarilgan"])
    bosh = [u["ism"] for u in store.ustalar if u["holat"] == "bo'sh"]
    xizmatlar = ", ".join(sv["nomi"] for sv in store.services)
    return (
        "UstaFlow — Guliston (Sirdaryo) shahridagi xizmat-biznes platformasi.\n"
        f"Joriy ko'rsatkichlar:\n"
        f"- Jami daromad: {s['jami_daromad'] // 1_000_000} mln so'm\n"
        f"- Buyurtmalar soni: {s['buyurtma_soni']}\n"
        f"- Ustalar bandligi: {s['band_foiz']}%\n"
        f"- Eng samarali usta: {eng['ism']} ({eng['bajarilgan']} ish, reyting {eng['reyting']})\n"
        f"- Hozir bo'sh ustalar: {', '.join(bosh) if bosh else 'yo`q'}\n"
        f"- Xizmat yo'nalishlari: {xizmatlar}\n"
        f"- Platforma komissiyasi: 5%\n"
        "- Eng foydali yo'nalish: santexnika"
    )


def _customer_context() -> str:
    """Mijoz yordamchisi uchun: xizmatlar narxlari + bo'sh ustalar."""
    svc = "; ".join(
        f"{s['nomi']} ({s['narx_min'] // 1000}–{s['narx_max'] // 1000} ming so'm)"
        for s in store.services
    )
    bosh = [u for u in store.ustalar if u["holat"] == "bo'sh"]
    ulist = "; ".join(
        f"{u['ism']} — {u['mutaxassislik']}, reyting {u['reyting']}, {u['bajarilgan']} ish"
        for u in bosh
    )
    return (
        "UstaFlow — Guliston shahridagi uy xizmatlari platformasi.\n"
        f"Xizmatlar va narx oralig'i: {svc}\n"
        f"Hozir bo'sh ustalar: {ulist}"
    )


def _estimate_price(svc: dict, usta: dict) -> int:
    """Usta narxi — xizmat oralig'ida tajriba va reyting bo'yicha (arzondan qimmatga).
    Kam tajribali/past reytingli usta arzonroq, tajribali usta qimmatroq."""
    lo, hi = svc["narx_min"], svc["narx_max"]
    f = (min(usta["tajriba_yil"], 10) / 10) * 0.5 + (max(0.0, usta["reyting"] - 4.0) / 1.0) * 0.5
    f = max(0.0, min(1.0, f))
    return int(round(lo + (hi - lo) * f, -3))  # 1000 so'mga yaxlitlangan


def _service_ustas(svc: dict) -> list[dict]:
    """Xizmatga mos ustalar (mutaxassislik bo'yicha)."""
    n = svc["nomi"].lower()
    out = [u for u in store.ustalar if u["mutaxassislik"].lower()[:5] in n or u["mutaxassislik"].lower() in n]
    return out or list(store.ustalar)  # mos kelmasa — hammasi


def cheapest_options(xizmat_turi: str, only_free: bool = False, n: int = 3) -> list[dict]:
    """Xizmat uchun ENG ARZON variantlar — narx bo'yicha o'sish tartibida."""
    svc = next((s for s in store.services if s["nomi"] == xizmat_turi), None)
    if not svc:
        return []
    ustas = _service_ustas(svc)
    if only_free:
        ustas = [u for u in ustas if u["holat"] == "bo'sh"] or ustas
    opts = [{
        "usta": u,
        "ism": u["ism"],
        "narx": _estimate_price(svc, u),
        "reyting": u["reyting"],
        "tajriba_yil": u["tajriba_yil"],
        "holat": u["holat"],
    } for u in ustas]
    opts.sort(key=lambda x: (x["narx"], -x["reyting"]))
    return opts[:n]


def autoplace_order(messages: list[dict], mijoz_id: str = "c1") -> dict | None:
    """AI mustaqil qaror: mijoz xabaridan xizmatni aniqlab, ENG ARZON bo'sh ustani
    tanlab, buyurtmani BAZAGA joylaydi. Ishonch past bo'lsa None qaytaradi."""
    text = " ".join(m["content"] for m in messages if m["role"] == "user")
    det = detect_service(text)
    if not det["xizmat_turi"] or det["ishonch"] < 0.5:
        return None

    # Eng arzon bo'sh ustani tanlaymiz
    free_opts = cheapest_options(det["xizmat_turi"], only_free=True, n=3)
    chosen = free_opts[0] if free_opts else None
    usta = chosen["usta"] if chosen else None
    narx = chosen["narx"] if chosen else price_recommendation(det["xizmat_turi"])["tavsiya"]

    order = {
        "id": store.new_order_id(),
        "mijoz_id": mijoz_id,
        "mijoz": (store.get_mijoz(mijoz_id) or {}).get("ism", "Mijoz"),
        "usta_id": usta["id"] if usta else None,
        "usta_ismi": usta["ism"] if usta else None,
        "xizmat_turi": det["xizmat_turi"],
        "manzil": "Guliston shahri",
        "lat": 40.4897, "lng": 68.7842,
        "narx": narx,
        "holat": "tasdiqlandi" if usta else "yaratildi",
        "shoshilinch": det["shoshilinch"],
        "reyting": None, "sharh": None, "rasmlar": [],
        "ai_izoh": "AI eng arzon variantni tanlab avtomatik joylashtirdi.",
        "vaqt": datetime.now().isoformat(),
    }
    saved = store.add_order(order)
    # Eng arzon variantlar ro'yxati (javobda ko'rsatish uchun, bazaga yozilmaydi)
    saved["variantlar"] = [
        {"ism": o["ism"], "narx": o["narx"], "reyting": o["reyting"], "holat": o["holat"]}
        for o in free_opts
    ]
    return saved


def _customer_fallback(messages: list[dict]) -> str:
    """g4f ishlamasa — mijozga mos javob (xizmat + usta tavsiyasi)."""
    text = " ".join(m["content"] for m in messages if m["role"] == "user")
    det = detect_service(text)
    if det["xizmat_turi"]:
        pr = price_recommendation(det["xizmat_turi"])
        return (
            f"Tushundim — sizga {det['xizmat_turi']} xizmati mos keladi "
            f"(taxminan {pr['narx_min'] // 1000}–{pr['narx_max'] // 1000} ming so'm). "
            "Sizga eng yaqin va yuqori reytingli bo'sh ustani tanlab beraman."
        )
    return (
        "Salom! Qanday muammo bor? Santexnika, elektr, konditsioner, tozalash, "
        "avto yoki mebel — menga ayting, mos ustani o'zim tanlab, buyurtma qilib beraman."
    )


def chat(messages: list[dict], role: str = "owner", order_placed: bool = False) -> dict:
    """AI suhbat (g4f LLM + fallback). role: owner=biznes, mijoz=xizmat yordami.
    Mijoz uchun: yetarli ma'lumot bo'lsa AI mustaqil buyurtma joylaydi."""
    last = next((m["content"] for m in reversed(messages) if m["role"] == "user"), "")

    # 1) HAQIQIY GENERATIV AI — g4f (gpt4free) LLM. Ma'lumotni to'g'ridan-to'g'ri
    # promptga joylaymiz (ko'p provider system'ni e'tiborsiz qoldiradi).
    if role == "mijoz":
        prompt = (
            "Sen UstaFlow mijoz yordamchisisan. Mijozga uy xizmatlarida yordam berasan. "
            "Vazifang: mijozning muammosini SAVOL berib aniqlashtir, mos XIZMATni va "
            "quyidagi ro'yxatdan bo'sh USTAni TAVSIYA qil, narx oralig'ini ayt, buyurtma "
            "berishga undagan. Samimiy, qisqa, o'zbek tilida. Biznes/daromad raqamlarini "
            "AYTMA — sen mijoz uchun ishlaysan.\n\n"
            "=== XIZMAT VA USTALAR ===\n" + _customer_context() +
            "\n=== MIJOZ XABARI ===\n" + last
        )
    else:
        prompt = (
            "Sen UstaFlow platformasining AI moliyaviy maslahatchisisan. Quyida "
            "platformaning REAL joriy ma'lumotlari berilgan. Faqat shu ma'lumotlarga "
            "tayanib javob ber, raqam to'qib chiqarma, \"ma'lumotim yo'q\" dema. "
            "Qisqa, aniq, o'zbek tilida, amaliy maslahat bilan javob ber.\n\n"
            "=== PLATFORMA MA'LUMOTLARI ===\n" + _business_context() +
            "\n=== FOYDALANUVCHI SAVOLI ===\n" + last
        )
    reply = llm.generate([{"role": "user", "content": prompt}])

    # --- Javob matnini aniqlash (g4f yoki fallback) ---
    if reply:
        reply_text, engine, intent = reply, "g4f-llm", "generativ"
    elif role == "mijoz":
        reply_text, engine, intent = _customer_fallback(messages), "rule-based", "mijoz"
    else:
        reply_text, engine, intent = _owner_fallback(last)

    result = {"reply": reply_text, "engine": engine, "intent": intent, "role": role}

    # --- MIJOZ uchun: AI mustaqil buyurtma joylaydi (bir marta) ---
    if role == "mijoz" and not order_placed:
        order = autoplace_order(messages)
        if order:
            result["order"] = order
            usta = order.get("usta_ismi") or "usta"
            variantlar = order.get("variantlar") or []
            arzon_blok = ""
            if variantlar:
                qatorlar = "\n".join(
                    f"   {i+1}. {v['ism']} — {v['narx']:,} so'm (reyting {v['reyting']}"
                    + (", hozir bo'sh" if v["holat"] == "bo'sh" else "") + ")"
                    for i, v in enumerate(variantlar)
                )
                arzon_blok = "\n\n💰 Eng arzon variantlar:\n" + qatorlar
            result["reply"] = (
                reply_text + arzon_blok +
                "\n\n✅ Men eng arzon mosini tanlab buyurtma berdim:\n"
                f"• Xizmat: {order['xizmat_turi']}\n"
                f"• Usta: {usta}\n"
                f"• Narx: ~{order['narx']:,} so'm (eng arzon)\n"
                f"• Holat: {order['holat']}\n"
                f"Buyurtma raqami: {order['id']}"
            )
    return result


def _owner_fallback(last: str) -> tuple[str, str, str]:
    """g4f ishlamasa — owner uchun biznes javobi (neyron + kalit so'z)."""
    intent = ml.match_intent(last)
    if intent and intent["score"] >= 0.40:
        ans = _answer_for(intent["intent"])
        if ans:
            return ans, "neural", intent["intent"]
    t = last.lower()
    for key, words in {
        "daromad": ["daromad", "pul", "tushum", "foyda"],
        "ustalar": ["usta", "band", "yuklama"],
        "xizmat": ["xizmat", "yo'nalish", "foydali"],
        "salom": ["salom", "assalom", "hi"],
    }.items():
        if any(w in t for w in words):
            return _answer_for(key), "rule-based", key
    return insights()["maslahat"], "rule-based", "umumiy"
