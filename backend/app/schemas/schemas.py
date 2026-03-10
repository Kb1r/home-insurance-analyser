from pydantic import BaseModel
from typing import Optional
from datetime import datetime


# --- Item Schemas ---
class ItemBase(BaseModel):
    name: str
    quantity: int = 1
    estimated_value: float

class ItemCreate(ItemBase):
    pass

class ItemUpdate(BaseModel):
    name: Optional[str] = None
    quantity: Optional[int] = None
    estimated_value: Optional[float] = None

class ItemResponse(ItemBase):
    id: int
    room_id: int
    created_at: datetime

    class Config:
        from_attributes = True


# --- Room Schemas ---
class RoomBase(BaseModel):
    name: str

class RoomCreate(RoomBase):
    pass

class RoomResponse(RoomBase):
    id: int
    created_at: datetime
    items: list[ItemResponse] = []
    total_value: float = 0.0

    class Config:
        from_attributes = True

    def model_post_init(self, __context):
        self.total_value = sum(i.estimated_value * i.quantity for i in self.items)


# --- Policy Schemas ---
class PolicyBase(BaseModel):
    coverage_limit: float

class PolicyCreate(PolicyBase):
    pass

class PolicyResponse(PolicyBase):
    id: int
    updated_at: datetime

    class Config:
        from_attributes = True


# --- Dashboard Schema ---
class DashboardResponse(BaseModel):
    total_contents_value: float
    coverage_limit: float
    gap_amount: float
    status: str  # "underinsured", "overinsured", "adequately_insured"
    rooms: list[RoomResponse]
