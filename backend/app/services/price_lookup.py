import httpx
from typing import Optional


async def lookup_price(item_name: str) -> Optional[float]:
    """
    Uses the Open Food Facts API for food items, and a fallback
    curated price list for common household items.
    """
    # Curated fallback prices for common household items
    fallback_prices = {
        "sofa": 800.0, "couch": 800.0, "tv": 600.0, "television": 600.0,
        "laptop": 1200.0, "computer": 900.0, "bed": 700.0, "mattress": 500.0,
        "fridge": 600.0, "refrigerator": 600.0, "washing machine": 500.0,
        "dishwasher": 450.0, "microwave": 80.0, "oven": 400.0,
        "wardrobe": 400.0, "desk": 200.0, "chair": 150.0, "table": 300.0,
        "phone": 800.0, "smartphone": 800.0, "tablet": 400.0, "ipad": 500.0,
        "camera": 500.0, "headphones": 150.0, "speaker": 100.0,
        "bookshelf": 120.0, "lamp": 50.0, "curtains": 80.0, "rug": 200.0,
        "bicycle": 400.0, "vacuum cleaner": 200.0, "iron": 40.0,
        "kettle": 30.0, "toaster": 25.0, "coffee machine": 80.0,
        "games console": 450.0, "playstation": 450.0, "xbox": 450.0,
    }

    name_lower = item_name.lower().strip()

    # Check fallback list first (fast, no network)
    for key, price in fallback_prices.items():
        if key in name_lower or name_lower in key:
            return price

    # Try Open Products Data API (free, no key needed)
    try:
        async with httpx.AsyncClient(timeout=5.0) as client:
            response = await client.get(
                "https://world.openfoodfacts.org/cgi/search.pl",
                params={"search_terms": item_name, "json": 1, "page_size": 1}
            )
            if response.status_code == 200:
                data = response.json()
                if data.get("products"):
                    # Food items average ~£5-15, return a mid estimate
                    return 10.0
    except Exception:
        pass

    return None


async def suggest_price(item_name: str) -> dict:
    price = await lookup_price(item_name)
    return {
        "item_name": item_name,
        "suggested_price": price,
        "found": price is not None
    }
