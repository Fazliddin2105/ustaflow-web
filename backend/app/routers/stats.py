from fastapi import APIRouter

from ..store import store

router = APIRouter(prefix="/api", tags=["Statistika"])

KOMISSIYA = 0.05


@router.get("/services")
def services():
    return {"count": len(store.services), "items": store.services}


@router.get("/stats/dashboard")
def dashboard():
    orders = store.orders
    jami_daromad = sum(o["narx"] for o in orders)
    jarayonda = sum(1 for o in orders if o["holat"] == "jarayonda")
    bajarilgan = sum(1 for o in orders if o["holat"] in ("tugatildi", "to'landi"))
    yangi = sum(1 for o in orders if o["holat"] in ("yaratildi", "tasdiqlandi"))

    holat_taqsimoti = [
        {"nomi": "Yangi", "qiymat": yangi, "rang": "#3b82f6"},
        {"nomi": "Jarayonda", "qiymat": jarayonda, "rang": "#8b5cf6"},
        {"nomi": "Bajarildi", "qiymat": bajarilgan, "rang": "#10b981"},
        {"nomi": "Bekor", "qiymat": sum(1 for o in orders if o["holat"] == "bekor_qilindi"), "rang": "#ef4444"},
    ]
    return {
        "jami_buyurtma": len(orders),
        "jarayonda": jarayonda,
        "bajarilgan": bajarilgan,
        "yangi": yangi,
        "jami_daromad": jami_daromad,
        "holat_taqsimoti": holat_taqsimoti,
        "haftalik_tushum": store.haftalik,
    }


@router.get("/stats/finance")
def finance():
    tug = [o for o in store.orders if o["holat"] in ("tugatildi", "to'landi")]
    jami = sum(o["narx"] for o in tug)
    komissiya = int(jami * KOMISSIYA)
    # xizmat bo'yicha daromad
    xizmat = {}
    for o in store.orders:
        xizmat[o["xizmat_turi"]] = xizmat.get(o["xizmat_turi"], 0) + o["narx"]
    return {
        "tugallangan_soni": len(tug),
        "tugallangan_jami": jami,
        "komissiya_5foiz": komissiya,
        "ustalarga_qoladi": jami - komissiya,
        "xizmat_boyicha": [{"nomi": k, "summa": v} for k, v in sorted(xizmat.items(), key=lambda x: -x[1])],
    }
