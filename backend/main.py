"""UstaFlow Demo Backend — FastAPI.

Ishga tushirish:
    pip install -r requirements.txt
    uvicorn main:app --reload --port 8000

Hujjatlar (Swagger):  http://localhost:8000/docs
"""
from __future__ import annotations

from fastapi import FastAPI
from fastapi.middleware.cors import CORSMiddleware
from fastapi.staticfiles import StaticFiles

from app.db import UPLOAD_DIR, init_db
from app.routers import ai_routes, auth, customers, orders, stats, workers
from app.store import store

# Bazani yaratish + seed (import vaqtida — startup'dan oldin tayyor bo'ladi)
init_db()

app = FastAPI(
    title="UstaFlow API",
    description="Servis biznes uchun AI boshqaruv platformasi — demo backend (soxta ma'lumotlar bilan).",
    version="1.0.0",
)

# Frontend (Vite) bilan ishlash uchun CORS
app.add_middleware(
    CORSMiddleware,
    allow_origins=["*"],
    allow_credentials=False,
    allow_methods=["*"],
    allow_headers=["*"],
)

app.include_router(auth.router)
app.include_router(workers.router)
app.include_router(customers.router)
app.include_router(orders.router)
app.include_router(ai_routes.router)
app.include_router(stats.router)

# Yuklangan media fayllar (rasmlar) — hammaga ko'rinadi
app.mount("/uploads", StaticFiles(directory=UPLOAD_DIR), name="uploads")


@app.get("/", tags=["Health"])
def root():
    return {
        "ok": True,
        "service": "UstaFlow API",
        "version": "1.0.0",
        "docs": "/docs",
        "stats": {
            "ustalar": len(store.ustalar),
            "mijozlar": len(store.mijozlar),
            "buyurtmalar": len(store.orders),
        },
    }


@app.get("/api/health", tags=["Health"])
def health():
    return {"status": "ok"}


@app.post("/api/admin/reset", tags=["Health"])
def reset():
    """Demo ma'lumotlarini boshlang'ich holatga qaytaradi."""
    store.reset()
    return {"ok": True}
