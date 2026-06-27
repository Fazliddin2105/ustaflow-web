"""SQLite database (SQLAlchemy) — doimiy saqlash.

Buyurtmalar, sharhlar, media fayllar shu yerda saqlanadi va qayta ishga
tushganda yo'qolmaydi. Mijoz/usta/owner hammasi bitta bazadan o'qiydi.
"""
from __future__ import annotations

import os

from sqlalchemy import (JSON, Boolean, Column, Float, Integer, String, Text,
                        create_engine)
from sqlalchemy.orm import declarative_base, sessionmaker

_DIR = os.path.dirname(os.path.dirname(os.path.abspath(__file__)))  # backend/
DB_PATH = os.path.join(_DIR, "ustaflow.db")
UPLOAD_DIR = os.path.join(_DIR, "uploads")

engine = create_engine(
    f"sqlite:///{DB_PATH}",
    connect_args={"check_same_thread": False},
)
SessionLocal = sessionmaker(bind=engine, autoflush=False, expire_on_commit=False)
Base = declarative_base()


class Order(Base):
    __tablename__ = "orders"
    seq = Column(Integer, primary_key=True, autoincrement=True)
    id = Column(String, unique=True, index=True)          # "#118001"
    mijoz_id = Column(String, nullable=True)
    mijoz = Column(String, default="Mijoz")
    usta_id = Column(String, nullable=True)
    usta_ismi = Column(String, nullable=True)
    xizmat_turi = Column(String)
    manzil = Column(String, default="")
    lat = Column(Float, nullable=True)
    lng = Column(Float, nullable=True)
    narx = Column(Integer, default=0)
    holat = Column(String, default="yaratildi")
    shoshilinch = Column(Boolean, default=False)
    reyting = Column(Integer, nullable=True)
    sharh = Column(Text, nullable=True)
    rasmlar = Column(JSON, default=list)
    ai_izoh = Column(Text, nullable=True)
    vaqt = Column(String)

    def to_dict(self) -> dict:
        return {
            "id": self.id,
            "mijoz_id": self.mijoz_id,
            "mijoz": self.mijoz,
            "usta_id": self.usta_id,
            "usta_ismi": self.usta_ismi,
            "xizmat_turi": self.xizmat_turi,
            "manzil": self.manzil,
            "lat": self.lat,
            "lng": self.lng,
            "narx": self.narx,
            "holat": self.holat,
            "shoshilinch": self.shoshilinch,
            "reyting": self.reyting,
            "sharh": self.sharh,
            "rasmlar": self.rasmlar or [],
            "ai_izoh": self.ai_izoh,
            "vaqt": self.vaqt,
        }


class Media(Base):
    __tablename__ = "media"
    id = Column(Integer, primary_key=True, autoincrement=True)
    url = Column(String)
    filename = Column(String)
    order_id = Column(String, nullable=True)
    kind = Column(String, default="review")   # review | order | portfolio
    created = Column(String)

    def to_dict(self) -> dict:
        return {
            "id": self.id, "url": self.url, "filename": self.filename,
            "order_id": self.order_id, "kind": self.kind, "created": self.created,
        }


def init_db() -> None:
    """Jadvallarni yaratadi va bo'sh bo'lsa seed buyurtmalarni yuklaydi."""
    os.makedirs(UPLOAD_DIR, exist_ok=True)
    Base.metadata.create_all(engine)
    from . import seed
    with SessionLocal() as s:
        if s.query(Order).count() == 0:
            for o in seed.build_orders():
                s.add(Order(**{k: o.get(k) for k in (
                    "id", "mijoz_id", "mijoz", "usta_id", "usta_ismi", "xizmat_turi",
                    "manzil", "lat", "lng", "narx", "holat", "shoshilinch",
                    "reyting", "sharh", "rasmlar", "vaqt")}))
            s.commit()
