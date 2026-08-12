from pydantic import BaseModel
from typing import Optional
from datetime import datetime


class TaskCreate(BaseModel):

    title: str
    description: Optional[str] = None
    priority: str = "medium"
    status: str = "todo"
    due_date: Optional[str] = None
    tags: list[str] = []
    estimated_time: Optional[str] = None
    progress: int = 0
    project: Optional[str] = None


class TaskResponse(BaseModel):

    id: int
    title: str
    description: Optional[str] = None
    priority: str
    status: str
    due_date: Optional[str] = None
    tags: list[str] = []
    estimated_time: Optional[str] = None
    progress: int
    project: Optional[str] = None
    completed: bool
    created_at: Optional[datetime] = None
    updated_at: Optional[datetime] = None
    class Config:

        from_attributes = True