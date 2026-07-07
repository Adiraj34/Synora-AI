from pydantic import BaseModel


class ScheduleCreate(BaseModel):

    title: str
    description: str
    date: str
    start_time: str
    end_time: str
    priority: str