from pydantic import BaseModel
from typing import Optional

class TaskCreate(BaseModel):
    title: str
    priority: str

class TaskResponse(BaseModel):
    id: int
    title: str
    priority: str
    completed: bool

    class Config:
        from_attributes = True