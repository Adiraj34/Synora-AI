from datetime import datetime

from pydantic import BaseModel


class HabitCreate(BaseModel):
    title: str


class HabitResponse(BaseModel):
    id: int
    title: str
    completed: bool
    streak: int
    created_at: datetime
    updated_at: datetime

    class Config:
        from_attributes = True