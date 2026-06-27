import os
import uuid
from datetime import datetime

from fastapi import APIRouter, File, HTTPException, UploadFile

from .. import ai
from ..db import UPLOAD_DIR
from ..schemas import CreateOrderRequest, ReviewRequest, UpdateStatusRequest
from ..store import store

router = APIRouter(prefix="/api/orders", tags=["Buyurtmalar"])

_VALID = {"yaratildi", "tasdiqlandi", "jarayonda", "tugatildi", "to'landi", "bekor_qilindi"}


@router.get("")
def list_orders(holat: str | None = None, mijoz_id: str | None = None,
                usta_id: str | None = None, limit: int = 100):
    items = store.orders
    if holat:
        items = [o for o in items if o["holat"] == holat]
    if mijoz_id:
        items = [o for o in items if o["mijoz_id"] == mijoz_id]
    if usta_id:
        items = [o for o in items if o["usta_id"] == usta_id]
    return {"count": len(items), "items": items[:limit]}


@router.get("/{order_id}")
def get_order(order_id: str):
    o = store.get_order(order_id)
    if not o:
        raise HTTPException(404, "Buyurtma topilmadi")
    return o


@router.post("", status_code=201)
def create_order(req: CreateOrderRequest):
    # AI narx tavsiyasi (narx berilmagan bo'lsa)
    narx = req.narx or ai.price_recommendation(req.xizmat_turi)["tavsiya"]

    # AI dispatcher — usta tanlash (usta berilmagan bo'lsa)
    usta = None
    izoh = None
    if req.usta_id:
        usta = store.get_usta(req.usta_id)
    else:
        ranked = ai.dispatch(req.xizmat_turi, req.lat or 40.4897, req.lng or 68.7842, req.shoshilinch)
        if ranked:
            usta = ranked[0]["usta"]
            izoh = ranked[0]["izoh"]

    order = {
        "id": store.new_order_id(),
        "mijoz_id": req.mijoz_id,
        "mijoz": (store.get_mijoz(req.mijoz_id) or {}).get("ism", "Mijoz"),
        "usta_id": usta["id"] if usta else None,
        "usta_ismi": usta["ism"] if usta else None,
        "xizmat_turi": req.xizmat_turi,
        "manzil": req.manzil,
        "lat": req.lat, "lng": req.lng,
        "narx": narx,
        "holat": "tasdiqlandi" if usta else "yaratildi",
        "shoshilinch": req.shoshilinch,
        "reyting": None, "sharh": None, "rasmlar": req.rasmlar or [],
        "ai_izoh": izoh,
        "vaqt": datetime.now().isoformat(),
    }
    return store.add_order(order)


@router.patch("/{order_id}/status")
def update_status(order_id: str, req: UpdateStatusRequest):
    if req.holat not in _VALID:
        raise HTTPException(400, f"Noto'g'ri holat. Ruxsat etilgan: {', '.join(_VALID)}")
    o = store.update_order(order_id, holat=req.holat)
    if not o:
        raise HTTPException(404, "Buyurtma topilmadi")
    return o


@router.post("/upload", tags=["Media"])
async def upload_media(file: UploadFile = File(...), order_id: str | None = None):
    """Rasm/media yuklaydi — diskka saqlanadi, hammaga ko'rinadigan URL qaytaradi."""
    ext = os.path.splitext(file.filename or "")[1].lower() or ".jpg"
    name = f"{uuid.uuid4().hex}{ext}"
    path = os.path.join(UPLOAD_DIR, name)
    with open(path, "wb") as f:
        f.write(await file.read())
    url = f"/uploads/{name}"
    store.add_media(url, file.filename or name, order_id, "review", datetime.now().isoformat())
    return {"ok": True, "url": url}


@router.post("/review", tags=["Baholash"])
def add_review(req: ReviewRequest):
    o = store.get_order(req.order_id)
    if not o:
        raise HTTPException(404, "Buyurtma topilmadi")
    # Mavjud rasmlarga yangi sharh rasmlarini qo'shamiz
    rasmlar = list(o.get("rasmlar") or []) + (req.rasmlar or [])
    o = store.update_order(req.order_id, reyting=req.reyting, sharh=req.izoh, rasmlar=rasmlar)
    xulosa = "Ijobiy baho" if req.reyting >= 4 else "E'tibor talab qiladi"
    return {"ok": True, "order": o, "ai_xulosa": xulosa}
