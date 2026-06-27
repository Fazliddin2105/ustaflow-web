from fastapi import APIRouter, HTTPException

from ..store import store

router = APIRouter(prefix="/api/workers", tags=["Ustalar"])


@router.get("")
def list_workers(holat: str | None = None, mutaxassislik: str | None = None):
    items = store.ustalar
    if holat:
        items = [u for u in items if u["holat"] == holat]
    if mutaxassislik:
        items = [u for u in items if u["mutaxassislik"].lower() == mutaxassislik.lower()]
    return {"count": len(items), "items": items}


@router.get("/{usta_id}")
def get_worker(usta_id: str):
    u = store.get_usta(usta_id)
    if not u:
        raise HTTPException(404, "Usta topilmadi")
    portfolio = [p for p in store.portfolio if p["usta_id"] == usta_id]
    return {**u, "portfolio": portfolio}
