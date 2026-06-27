# UstaFlow — Demo Backend (FastAPI)

Servis biznes uchun AI boshqaruv platformasi — **demo darajadagi backend** (soxta ustalar/ma'lumotlar, in-memory). Ma'lumotlar bazasi shart emas — hamma narsa xotirada.

## Ishga tushirish

**Windows (eng oson):**
```
run.bat
```

**Yoki qo'lda:**
```bash
python -m venv venv
venv\Scripts\activate           # Windows
pip install -r requirements.txt
uvicorn main:app --reload --port 8000
```

- API: http://localhost:8000
- **Swagger hujjatlar:** http://localhost:8000/docs
- Health: http://localhost:8000/api/health

## Endpointlar

| Metod | Yo'l | Tavsif |
|---|---|---|
| GET | `/api/services` | Xizmat turlari (narx oralig'i bilan) |
| GET | `/api/workers` | Ustalar ro'yxati (`?holat=bo'sh&mutaxassislik=Santexnik`) |
| GET | `/api/workers/{id}` | Usta + portfolio |
| GET | `/api/customers` | Mijozlar |
| GET | `/api/customers/{id}` | Mijoz + buyurtmalari |
| GET | `/api/orders` | Buyurtmalar (`?holat=&mijoz_id=`) |
| POST | `/api/orders` | Buyurtma yaratish (AI dispatcher avtomatik usta tanlaydi) |
| PATCH | `/api/orders/{id}/status` | Status o'zgartirish |
| POST | `/api/orders/review` | Baholash (reyting + izoh + rasm) |
| **POST** | `/api/ai/parse` | **NLP:** matndan xizmat turini aniqlash |
| **POST** | `/api/ai/dispatch` | **AI Dispatcher:** ustalarni ball bilan tartiblash |
| **POST** | `/api/ai/price` | **AI narx tavsiyasi** |
| **POST** | `/api/ai/chat` | **AI suhbat** (biznes ma'lumotlari asosida) |
| **GET** | `/api/ai/insights` | **AI tavsiyalar** + moliyaviy maslahat (owner) |
| GET | `/api/stats/dashboard` | KPI, holat taqsimoti, haftalik tushum |
| GET | `/api/stats/finance` | Daromad, 5% komissiya, xizmat bo'yicha |
| POST | `/api/auth/login` | Demo auth (mock token) |
| POST | `/api/admin/reset` | Ma'lumotlarni boshlang'ich holatga qaytarish |

## AI moduli (`app/ai.py`)
Ochiq kodli, qoidaviy (rule-based) — internetsiz ishlaydi:
- **NLP:** kalit so'zlardan xizmat turi va shoshilinchlikni aniqlaydi
- **Dispatcher:** masofa (haversine) + reyting + bo'sh holat + mutaxassislik bo'yicha scoring
- **Chat / Insights:** real seed ma'lumotidan hisoblangan javoblar

> Keyinroq `app/ai.py` ni LLM (masalan Claude API) bilan almashtirish mumkin — interfeys o'zgarmaydi.

## Struktura
```
backend/
  main.py              FastAPI ilova + CORS
  requirements.txt
  run.bat
  app/
    seed.py            Soxta ma'lumotlar (Guliston)
    store.py           In-memory ombor
    schemas.py         Pydantic modellar
    ai.py              AI moduli
    routers/           workers, customers, orders, ai_routes, stats, auth
```
