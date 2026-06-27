from fastapi import APIRouter

from .. import ai, llm, ml
from ..schemas import ChatRequest, DispatchRequest, NlpParseRequest, PriceRequest

router = APIRouter(prefix="/api/ai", tags=["AI"])


@router.post("/parse")
def parse(req: NlpParseRequest):
    """Erkin matndan xizmat turi, shoshilinchlikni ajratadi (NLP)."""
    return ai.detect_service(req.text)


@router.post("/dispatch")
def dispatch(req: DispatchRequest):
    """AI Dispatcher — eng mos ustalarni ball bilan tartiblaydi."""
    ranked = ai.dispatch(req.xizmat_turi, req.lat, req.lng, req.shoshilinch)
    return {"count": len(ranked), "tavsiya": ranked[0] if ranked else None, "items": ranked}


@router.post("/price")
def price(req: PriceRequest):
    """AI narx tavsiyasi."""
    return ai.price_recommendation(req.xizmat_turi)


@router.post("/chat")
def chat(req: ChatRequest):
    """AI suhbat — owner uchun biznes maslahat, mijoz uchun xizmat yordami (g4f LLM)."""
    return ai.chat([m.model_dump() for m in req.messages], role=req.role, order_placed=req.order_placed)


@router.get("/status")
def ai_status():
    """AI dvigateli holati — generativ LLM va neyron model."""
    return {
        "llm": "g4f (gpt4free)",
        "llm_ready": llm.is_ready(),
        "neural_ready": ml.is_ready(),
        "model": ml._MODEL_NAME,
    }


@router.get("/insights")
def insights():
    """Owner uchun AI tavsiyalar + moliyaviy maslahat."""
    return ai.insights()
