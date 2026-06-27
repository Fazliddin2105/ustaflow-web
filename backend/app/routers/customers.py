from fastapi import APIRouter, HTTPException

from ..store import store

router = APIRouter(prefix="/api/customers", tags=["Mijozlar"])


@router.get("")
def list_customers():
    return {"count": len(store.mijozlar), "items": store.mijozlar}


@router.get("/{mijoz_id}")
def get_customer(mijoz_id: str):
    m = store.get_mijoz(mijoz_id)
    if not m:
        raise HTTPException(404, "Mijoz topilmadi")
    orders = [o for o in store.orders if o["mijoz_id"] == mijoz_id]
    return {**m, "buyurtmalar": orders}
