from pydantic import BaseModel
from datetime import date
from datetime import datetime


class ScheduleCreate(BaseModel):

    title: str

    description: str | None = None

    date: date

    start_time: str

    end_time: str


class ScheduleResponse(BaseModel):

    id: int

    title: str

    description: str | None = None

    date: date

    start_time: str

    end_time: str

    completed: bool

    created_at: datetime

    updated_at: datetime

    class Config:
        from_attributes = True