from datetime import datetime
from typing import Optional

from pydantic import BaseModel, Field, field_validator


class TaskCreate(BaseModel):
    title: str
    description: Optional[str] = None
    priority: str = "medium"
    status: str = "todo"
    due_date: Optional[str] = None
    tags: list[str] = Field(default_factory=list)
    estimated_time: Optional[str] = None
    progress: int = Field(
        default=0,
        ge=0,
        le=100
    )
    project: Optional[str] = None

class TaskProgressUpdate(BaseModel):
    progress: int = Field(ge=0, le=100)


class TaskStatusUpdate(BaseModel):
    status: str


class TaskResponse(BaseModel):
    id: int
    title: str
    description: Optional[str] = None
    priority: str
    status: str
    due_date: Optional[str] = None
    tags: list[str] = Field(
        default_factory=list
    )
    estimated_time: Optional[str] = None
    progress: int
    project: Optional[str] = None
    completed: bool
    created_at: Optional[datetime] = None
    updated_at: Optional[datetime] = None

    @field_validator("tags", mode="before")
    @classmethod
    def parse_tags(cls, value):
        if not value:
            return []
        if isinstance(value, list):
            return value
        try:
            import json
            return json.loads(value)
        except (json.JSONDecodeError, TypeError):
            return []

    class Config:
        from_attributes = True