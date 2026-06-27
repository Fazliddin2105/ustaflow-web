"""Ma'lumotlar ombori.

Katalog (xizmatlar, ustalar, mijozlar) — xotirada (statik ma'lumot).
Buyurtmalar, sharhlar, media — SQLite bazada (doimiy, qayta yuklashda saqlanadi).
Hammasi bitta jarayon orqali — mijoz/usta/owner bir xil ma'lumotni ko'radi.
"""
from __future__ import annotations

import copy

from . import seed
from .db import Media, Order, SessionLocal


class Store:
    def __init__(self) -> None:
        self.services = copy.deepcopy(seed.SERVICES)
        self.ustalar = copy.deepcopy(seed.USTALAR)
        self.mijozlar = copy.deepcopy(seed.MIJOZLAR)
        self.portfolio = copy.deepcopy(seed.PORTFOLIO)
        self.haftalik = copy.deepcopy(seed.HAFTALIK_TUSHUM)

    # --- Ustalar ---
    def get_usta(self, usta_id: str) -> dict | None:
        return next((u for u in self.ustalar if u["id"] == usta_id), None)

    # --- Mijozlar ---
    def get_mijoz(self, mijoz_id: str) -> dict | None:
        return next((m for m in self.mijozlar if m["id"] == mijoz_id), None)

    # --- Buyurtmalar (DB) ---
    @property
    def orders(self) -> list[dict]:
        with SessionLocal() as s:
            rows = s.query(Order).order_by(Order.seq.desc()).all()
            return [r.to_dict() for r in rows]

    def get_order(self, order_id: str) -> dict | None:
        with SessionLocal() as s:
            r = s.query(Order).filter(Order.id == order_id).first()
            return r.to_dict() if r else None

    def add_order(self, data: dict) -> dict:
        cols = {c.name for c in Order.__table__.columns}
        with SessionLocal() as s:
            row = Order(**{k: v for k, v in data.items() if k in cols})
            s.add(row)
            s.commit()
            return row.to_dict()

    def update_order(self, order_id: str, **fields) -> dict | None:
        with SessionLocal() as s:
            r = s.query(Order).filter(Order.id == order_id).first()
            if not r:
                return None
            for k, v in fields.items():
                setattr(r, k, v)
            s.commit()
            return r.to_dict()

    def new_order_id(self) -> str:
        with SessionLocal() as s:
            n = s.query(Order).count()
        return f"#{118000 + n + 1}"

    # --- Media ---
    def add_media(self, url: str, filename: str, order_id: str | None, kind: str, created: str) -> dict:
        with SessionLocal() as s:
            m = Media(url=url, filename=filename, order_id=order_id, kind=kind, created=created)
            s.add(m)
            s.commit()
            return m.to_dict()

    def media_for(self, order_id: str) -> list[dict]:
        with SessionLocal() as s:
            return [m.to_dict() for m in s.query(Media).filter(Media.order_id == order_id).all()]

    def reset(self) -> None:
        from .db import Base, engine
        Base.metadata.drop_all(engine)
        from .db import init_db
        init_db()
        self.__init__()


store = Store()
