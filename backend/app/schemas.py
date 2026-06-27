"""Pydantic so'rov/javob modellari."""
from __future__ import annotations

from pydantic import BaseModel, Field


# --- Auth ---
class LoginRequest(BaseModel):
    telefon: str
    rol: str = "mijoz"  # mijoz | usta | owner


# --- Buyurtma ---
class CreateOrderRequest(BaseModel):
    mijoz_id: str | None = None
    xizmat_turi: str
    manzil: str
    lat: float | None = None
    lng: float | None = None
    shoshilinch: bool = False
    narx: int | None = None
    usta_id: str | None = None
    rasmlar: list[str] = []


class UpdateStatusRequest(BaseModel):
    holat: str = Field(..., description="yaratildi|tasdiqlandi|jarayonda|tugatildi|to'landi|bekor_qilindi")


class ReviewRequest(BaseModel):
    order_id: str
    reyting: int = Field(..., ge=1, le=5)
    izoh: str = ""
    rasmlar: list[str] = []


# --- AI ---
class NlpParseRequest(BaseModel):
    text: str


class NlpParseResponse(BaseModel):
    xizmat_id: int | None
    xizmat_turi: str | None
    spec: str | None
    shoshilinch: bool
    ishonch: float  # 0..1


class DispatchRequest(BaseModel):
    xizmat_turi: str
    lat: float = 40.4897
    lng: float = 68.7842
    shoshilinch: bool = False


class ChatMessage(BaseModel):
    role: str  # user | assistant
    content: str


class ChatRequest(BaseModel):
    messages: list[ChatMessage]
    role: str = "owner"  # owner | mijoz
    order_placed: bool = False  # mijoz suhbatida buyurtma allaqachon joylashtirilganmi


class PriceRequest(BaseModel):
    xizmat_turi: str
