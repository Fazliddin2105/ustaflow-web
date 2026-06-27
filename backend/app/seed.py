"""Demo uchun soxta (seed) ma'lumotlar — Guliston, Sirdaryo viloyati."""
from __future__ import annotations

import random
from datetime import datetime, timedelta

GULISTON = {"lat": 40.4897, "lng": 68.7842}

# --- Xizmat turlari (AI narx oralig'i bilan) ---
SERVICES = [
    {"id": 1, "nomi": "Santexnika ta'mirlash", "icon": "🔧", "spec": "Santexnik", "narx_min": 80_000, "narx_max": 350_000},
    {"id": 2, "nomi": "Elektr ta'mirlash", "icon": "⚡", "spec": "Elektrik", "narx_min": 70_000, "narx_max": 300_000},
    {"id": 3, "nomi": "Konditsioner xizmati", "icon": "❄️", "spec": "Konditsioner ustasi", "narx_min": 90_000, "narx_max": 400_000},
    {"id": 4, "nomi": "Uy tozalash", "icon": "🧹", "spec": "Tozalash xizmati", "narx_min": 60_000, "narx_max": 250_000},
    {"id": 5, "nomi": "Avto-servis", "icon": "🚗", "spec": "Avto-usta", "narx_min": 120_000, "narx_max": 500_000},
    {"id": 6, "nomi": "Mebel yig'ish", "icon": "🛋️", "spec": "Montajchi", "narx_min": 100_000, "narx_max": 600_000},
]

# --- Ustalar (soxta, Guliston koordinatalari bilan) ---
USTALAR = [
    {"id": "u1", "ism": "Eldor Ramazonov", "mutaxassislik": "Santexnik", "tajriba_yil": 7, "reyting": 4.9, "bajarilgan": 127, "holat": "bo'sh", "verifikatsiya": "brigadir_kafolati", "manzil": "Guliston, 3-mavze", "oylik_daromad": 8_400_000, "rad_etish": 0, "lat": 40.4925, "lng": 68.7810, "avatar": "https://i.pravatar.cc/120?img=12"},
    {"id": "u2", "ism": "Asad Hodorov", "mutaxassislik": "Elektrik", "tajriba_yil": 5, "reyting": 4.8, "bajarilgan": 102, "holat": "bo'sh", "verifikatsiya": "hujjat", "manzil": "Guliston, Markaz", "oylik_daromad": 7_150_000, "rad_etish": 1, "lat": 40.4880, "lng": 68.7905, "avatar": "https://i.pravatar.cc/120?img=13"},
    {"id": "u3", "ism": "Donisbek Toirov", "mutaxassislik": "Avto-servis", "tajriba_yil": 9, "reyting": 4.7, "bajarilgan": 98, "holat": "band", "verifikatsiya": "brigadir_kafolati", "manzil": "Guliston, Yangiyer yo'li", "oylik_daromad": 9_800_000, "rad_etish": 0, "lat": 40.4860, "lng": 68.7780, "avatar": "https://i.pravatar.cc/120?img=14"},
    {"id": "u4", "ism": "Baxtiyor Tohirov", "mutaxassislik": "Konditsioner", "tajriba_yil": 4, "reyting": 4.6, "bajarilgan": 86, "holat": "oflayn", "verifikatsiya": "telefon", "manzil": "Guliston, 5-mavze", "oylik_daromad": 5_900_000, "rad_etish": 3, "lat": 40.4952, "lng": 68.7862, "avatar": "https://i.pravatar.cc/120?img=15"},
    {"id": "u5", "ism": "Davron Rustamov", "mutaxassislik": "Santexnik", "tajriba_yil": 3, "reyting": 4.5, "bajarilgan": 75, "holat": "bo'sh", "verifikatsiya": "telefon", "manzil": "Guliston, Sirdaryo ko'chasi", "oylik_daromad": 5_100_000, "rad_etish": 2, "lat": 40.4908, "lng": 68.7924, "avatar": "https://i.pravatar.cc/120?img=33"},
    {"id": "u6", "ism": "Jasur Yusupov", "mutaxassislik": "Elektrik", "tajriba_yil": 2, "reyting": 4.2, "bajarilgan": 41, "holat": "band", "verifikatsiya": "telefon", "manzil": "Guliston, Bog'ishamol", "oylik_daromad": 3_200_000, "rad_etish": 3, "lat": 40.4872, "lng": 68.7838, "avatar": "https://i.pravatar.cc/120?img=51"},
    {"id": "u7", "ism": "Sardor Aliyev", "mutaxassislik": "Avto-servis", "tajriba_yil": 6, "reyting": 4.6, "bajarilgan": 64, "holat": "bo'sh", "verifikatsiya": "hujjat", "manzil": "Guliston, Mustaqillik ko'chasi", "oylik_daromad": 4_700_000, "rad_etish": 1, "lat": 40.4938, "lng": 68.7896, "avatar": "https://i.pravatar.cc/120?img=52"},
    {"id": "u8", "ism": "Madina Yusupova", "mutaxassislik": "Tozalash", "tajriba_yil": 4, "reyting": 4.8, "bajarilgan": 93, "holat": "bo'sh", "verifikatsiya": "hujjat", "manzil": "Guliston, 2-mavze", "oylik_daromad": 4_300_000, "rad_etish": 0, "lat": 40.4896, "lng": 68.7768, "avatar": "https://i.pravatar.cc/120?img=45"},
]

# --- Mijozlar ---
MIJOZLAR = [
    {"id": "c1", "ism": "Bekzod Ergashev", "telefon": "+998 90 123 45 01", "manzil": "Guliston, Chilonzor", "buyurtma_soni": 5, "jami_sarflagan": 1_250_000, "balans": 856_000},
    {"id": "c2", "ism": "Otabek Karimov", "telefon": "+998 91 234 56 02", "manzil": "Guliston, Yakkasaroy", "buyurtma_soni": 3, "jami_sarflagan": 640_000, "balans": 320_000},
    {"id": "c3", "ism": "Asror Niyozov", "telefon": "+998 93 345 67 03", "manzil": "Guliston, Sergeli", "buyurtma_soni": 8, "jami_sarflagan": 2_180_000, "balans": 1_100_000},
    {"id": "c4", "ism": "Dilshod Rustamov", "telefon": "+998 94 456 78 04", "manzil": "Guliston, Mirzo Ulug'bek", "buyurtma_soni": 2, "jami_sarflagan": 310_000, "balans": 150_000},
    {"id": "c5", "ism": "Sardor Alimov", "telefon": "+998 97 567 89 05", "manzil": "Guliston, Shayxontohur", "buyurtma_soni": 6, "jami_sarflagan": 1_540_000, "balans": 540_000},
    {"id": "c6", "ism": "Farid Karim", "telefon": "+998 99 678 90 06", "manzil": "Guliston, 3-mavze", "buyurtma_soni": 4, "jami_sarflagan": 980_000, "balans": 856_000},
    {"id": "c7", "ism": "Jamshid Tursunov", "telefon": "+998 90 789 01 07", "manzil": "Guliston, Bog'ishamol", "buyurtma_soni": 1, "jami_sarflagan": 150_000, "balans": 90_000},
]

_MANZILLAR = ["Guliston, Chilonzor", "Guliston, Yakkasaroy", "Guliston, Sergeli", "Guliston, Mirzo Ulug'bek", "Guliston, Shayxontohur", "Guliston, 3-mavze", "Guliston, Bog'ishamol"]
_HOLATLAR = ["yaratildi", "tasdiqlandi", "jarayonda", "tugatildi", "to'landi", "bekor_qilindi"]


def build_orders() -> list[dict]:
    """40+ soxta buyurtma generatsiya qiladi."""
    random.seed(42)
    orders = []
    now = datetime(2026, 6, 27, 10, 30)
    for i in range(42):
        svc = SERVICES[i % len(SERVICES)]
        usta = None if i % 6 == 5 else USTALAR[i % len(USTALAR)]
        holat = _HOLATLAR[(i + 2) % len(_HOLATLAR)]
        narx = svc["narx_min"] + (i % 9) * 30_000
        vaqt = now - timedelta(hours=i * 5)
        orders.append({
            "id": f"#{117001 + i}",
            "mijoz": MIJOZLAR[i % len(MIJOZLAR)]["ism"],
            "mijoz_id": MIJOZLAR[i % len(MIJOZLAR)]["id"],
            "usta_id": usta["id"] if usta else None,
            "usta_ismi": usta["ism"] if usta else None,
            "xizmat_turi": svc["nomi"],
            "manzil": _MANZILLAR[i % len(_MANZILLAR)],
            "lat": GULISTON["lat"] + random.uniform(-0.02, 0.02),
            "lng": GULISTON["lng"] + random.uniform(-0.02, 0.02),
            "narx": narx,
            "holat": holat,
            "shoshilinch": i % 7 == 0,
            "reyting": (4 + i % 2) if holat == "to'landi" else None,
            "sharh": None,
            "rasmlar": [],
            "vaqt": vaqt.isoformat(),
        })
    return orders


PORTFOLIO = [
    {"id": "p1", "usta_id": "u1", "buyurtma_id": "#117001", "izoh": "Kran va smesitel to'liq almashtirildi, kafolat 6 oy", "pul_miqdori": 180_000, "rasmlar": [], "sana": "2026-06-20"},
    {"id": "p2", "usta_id": "u1", "buyurtma_id": "#117010", "izoh": "Kanalizatsiya tozalandi, tezkor bajarildi", "pul_miqdori": 150_000, "rasmlar": [], "sana": "2026-06-18"},
    {"id": "p3", "usta_id": "u1", "buyurtma_id": "#117020", "izoh": "Isitish tizimi montaji, yangi radiatorlar o'rnatildi", "pul_miqdori": 450_000, "rasmlar": [], "sana": "2026-06-14"},
]

# Haftalik tushum (owner dashboard uchun)
HAFTALIK_TUSHUM = [
    {"kun": "Du", "tushum": 2_100_000},
    {"kun": "Se", "tushum": 2_800_000},
    {"kun": "Pa", "tushum": 3_400_000},
    {"kun": "Ju", "tushum": 2_600_000},
    {"kun": "Sh", "tushum": 3_900_000},
    {"kun": "Ya", "tushum": 4_700_000},
]
