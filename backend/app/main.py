from fastapi import FastAPI
from fastapi.middleware.cors import CORSMiddleware

from app.api import rooms, items, dashboard, price
from app.database import engine, Base

app = FastAPI(
    title="Home Contents Insurance Gap Analyser",
    description="Catalogue your home contents and find your insurance coverage gap",
    version="1.0.0"
)

app.add_middleware(
    CORSMiddleware,
    allow_origins=["http://localhost:4200"],  # Angular dev server
    allow_credentials=True,
    allow_methods=["*"],
    allow_headers=["*"],
)

app.include_router(rooms.router, prefix="/api")
app.include_router(items.router, prefix="/api")
app.include_router(dashboard.router, prefix="/api")
app.include_router(price.router, prefix="/api")


@app.on_event("startup")
async def startup():
    async with engine.begin() as conn:
        await conn.run_sync(Base.metadata.create_all)


@app.get("/health")
async def health():
    return {"status": "ok"}
