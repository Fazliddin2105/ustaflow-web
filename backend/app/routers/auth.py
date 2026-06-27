from fastapi import APIRouter

from ..schemas import LoginRequest
from ..store import store

router = APIRouter(prefix="/api/auth", tags=["Auth"])


@router.post("/login")
def login(req: LoginRequest):
    """Demo auth — telefon raqam bo'yicha foydalanuvchini qaytaradi (mock token)."""
    user = None
    if req.rol == "mijoz":
        user = next((m for m in store.mijozlar if m["telefon"].replace(" ", "").endswith(req.telefon[-4:])), store.mijozlar[0])
    elif req.rol == "usta":
        user = store.ustalar[0]
    else:
        user = {"id": "owner1", "ism": "Fazliddin Tohirov", "rol": "owner"}
    return {"token": f"demo-{req.rol}-token", "rol": req.rol, "user": user}
