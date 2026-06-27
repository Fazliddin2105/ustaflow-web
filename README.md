# 🚀 UstaFlow — AI bilan ishlaydigan xizmat-biznes platformasi

UstaFlow — uy xizmatlari (santexnika, elektrika, konditsioner, tozalash, avto-servis, mebel) uchun
**AI bilan ishlaydigan** to'liq stekli platforma. Mijoz, usta va biznes egasi (owner) uchun alohida
panellar, real generativ AI yordamchi va doimiy ma'lumotlar bazasi bilan.

## ✨ Asosiy imkoniyatlar

### 🤖 Sun'iy intellekt (haqiqiy AI, soxta emas)
- **Generativ LLM** — `g4f` (gpt4free) orqali real til modeli, har bir javob platformaning
  jonli ma'lumotlariga asoslanadi (grounding).
- **Neyron NLP** — `sentence-transformers` (multilingual-e5) bilan mijoz matnidan xizmat turini
  semantik aniqlash (paraphrase, xato yozuvlarni ham tushunadi).
- **Mijoz AIsi** — muammoni savol berib aniqlaydi, **eng arzon variantlarni** ko'rsatadi va
  o'zi **mustaqil ravishda mos ustani tanlab, buyurtmani bazaga joylaydi**.
- **Owner AIsi** — biznes-maslahatchi: daromad, ustalar bandligi, prognoz va o'sish tahlili.
- **AI Dispatcher** — masofa + reyting + bandlik bo'yicha eng mos ustani avtomatik tanlaydi.

### 📦 Buyurtmalar va doimiy ma'lumotlar
- Buyurtmalar **SQLite bazada** saqlanadi — qayta ishga tushganda yo'qolmaydi.
- Mijoz sharh va rasm qoldirsa — u **owner va usta panelida ham ko'rinadi** (umumiy manba).
- Rasm/media fayllar diskka yuklanadi va URL orqali xizmat qilinadi.

### 👥 Uch rol uchun panel
- **Mijoz** — AI yordamchi orqali buyurtma berish, ustani real vaqtda kuzatish, sharh qoldirish.
- **Usta** — buyurtmalarni qabul/rad qilish, holatni boshqarish.
- **Owner / Dispatcher** — to'liq dashboard, tahlil, buyurtma va usta boshqaruvi, AI biznes-maslahat.

## 🛠️ Texnologiyalar

**Frontend**
- React 18 + Vite
- Tailwind CSS (glassmorphism dizayn)
- Zustand (state management)
- Framer Motion, Recharts, Lucide React

**Backend / AI**
- Python 3.12 + FastAPI + Uvicorn
- `g4f` — generativ LLM (bepul, API kalitsiz)
- `sentence-transformers` — semantik NLP (neyron model)
- SQLAlchemy 2.0 + SQLite — doimiy ma'lumotlar bazasi

## 📁 Loyiha tuzilishi

```
ustaflow-web/
├── src/                      # React frontend
│   ├── components/           # Owner dashboard (Orders, Workers, AI, ...)
│   ├── mijoz/                # Mijoz ilovasi (AI buyurtma chat, kuzatuv)
│   ├── usta/                 # Usta paneli
│   ├── store/                # Zustand store'lar
│   ├── api.js                # Backend API klienti
│   └── Root.jsx              # Routerlar + global AI yordamchi
│
├── backend/                  # Python FastAPI backend
│   ├── app/
│   │   ├── ai.py             # AI mantiq (chat, dispatcher, narx, insights)
│   │   ├── llm.py            # g4f generativ LLM
│   │   ├── ml.py             # sentence-transformers neyron NLP
│   │   ├── db.py             # SQLAlchemy modellar (Order, Media)
│   │   ├── store.py          # Ma'lumotlar ombori (katalog + DB)
│   │   ├── seed.py           # Boshlang'ich ma'lumotlar
│   │   ├── schemas.py        # Pydantic modellar
│   │   └── routers/          # API endpointlar (ai, orders)
│   ├── main.py               # FastAPI ilova
│   └── requirements.txt
│
├── index.html, vite.config.js, tailwind.config.js
└── package.json
```

## 🚀 Ishga tushirish

### 1) Backend (Python AI)
```bash
cd backend
python -m venv venv
venv\Scripts\activate        # Windows  (Linux/Mac: source venv/bin/activate)
pip install -r requirements.txt
python -m uvicorn main:app --host 127.0.0.1 --port 8000
```
API hujjatlari: `http://127.0.0.1:8000/docs`

### 2) Frontend (React)
```bash
npm install
npm run dev
```
Sayt: `http://localhost:3000`

> Frontend backendga `http://127.0.0.1:8000` orqali ulanadi. Boshqa manzil uchun
> `VITE_API_URL` muhit o'zgaruvchisini bering.

## 🔌 Asosiy API endpointlar

| Method | Endpoint | Tavsif |
|--------|----------|--------|
| `POST` | `/api/ai/chat` | AI suhbat (owner=biznes, mijoz=xizmat + avtomatik buyurtma) |
| `POST` | `/api/ai/parse` | Matndan xizmat turini aniqlash (neyron NLP) |
| `POST` | `/api/ai/dispatch` | AI dispatcher — eng mos ustani tanlash |
| `GET`  | `/api/ai/insights` | Owner uchun AI biznes tahlili |
| `GET`  | `/api/orders` | Buyurtmalar ro'yxati (bazadan) |
| `POST` | `/api/orders` | Buyurtma yaratish |
| `POST` | `/api/orders/review` | Sharh + reyting qoldirish |
| `POST` | `/api/orders/upload` | Rasm/media yuklash |

## 📝 Litsenziya

MIT

---

**UstaFlow** — uy xizmatlari uchun AI bilan ishlaydigan zamonaviy platforma.
