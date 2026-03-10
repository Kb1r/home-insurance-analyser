from fastapi import APIRouter, Depends
from sqlalchemy.ext.asyncio import AsyncSession
from sqlalchemy import select
from sqlalchemy.orm import selectinload

from app.database import get_db
from app.models.models import Room, InsurancePolicy
from app.schemas.schemas import DashboardResponse, RoomResponse, PolicyCreate, PolicyResponse

router = APIRouter(tags=["dashboard"])


@router.get("/dashboard", response_model=DashboardResponse)
async def get_dashboard(db: AsyncSession = Depends(get_db)):
    rooms_result = await db.execute(select(Room).options(selectinload(Room.items)))
    rooms = rooms_result.scalars().all()

    policy_result = await db.execute(select(InsurancePolicy).order_by(InsurancePolicy.id.desc()))
    policy = policy_result.scalar_one_or_none()

    total = sum(item.estimated_value * item.quantity for room in rooms for item in room.items)
    coverage = policy.coverage_limit if policy else 0.0
    gap = coverage - total

    if coverage == 0:
        status = "no_policy_set"
    elif gap < 0:
        status = "underinsured"
    elif gap > total * 0.2:
        status = "overinsured"
    else:
        status = "adequately_insured"

    return DashboardResponse(
        total_contents_value=total,
        coverage_limit=coverage,
        gap_amount=gap,
        status=status,
        rooms=[RoomResponse.model_validate(r) for r in rooms]
    )


@router.post("/policy", response_model=PolicyResponse, status_code=201)
async def set_policy(policy: PolicyCreate, db: AsyncSession = Depends(get_db)):
    db_policy = InsurancePolicy(coverage_limit=policy.coverage_limit)
    db.add(db_policy)
    await db.commit()
    await db.refresh(db_policy)
    return db_policy
