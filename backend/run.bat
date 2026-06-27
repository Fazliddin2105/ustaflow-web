@echo off
cd /d %~dp0
if not exist venv (
  echo [UstaFlow] Virtual muhit yaratilmoqda...
  python -m venv venv
)
call venv\Scripts\activate
echo [UstaFlow] Bog'liqliklar o'rnatilmoqda...
pip install -q -r requirements.txt
echo [UstaFlow] Server ishga tushmoqda -> http://localhost:8000/docs
uvicorn main:app --reload --port 8000
