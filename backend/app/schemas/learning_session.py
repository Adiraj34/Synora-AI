from pydantic import BaseModel
from datetime import date
from datetime import datetime


class LearningSessionCreate(BaseModel):

    subject: str

    duration: int

    date: date

    notes: str | None = None


class LearningSessionResponse(BaseModel):

    id: int

    subject: str

    duration: int

    date: date

    notes: str | None

    created_at: datetime

    updated_at: datetime

    class Config:
        from_attributes = True