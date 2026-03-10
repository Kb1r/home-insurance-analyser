from fastapi import APIRouter
from app.services.price_lookup import suggest_price

router = APIRouter(prefix="/price", tags=["price"])

@router.get("/suggest")
async def get_price_suggestion(item_name: str):
    return await suggest_price(item_name)
