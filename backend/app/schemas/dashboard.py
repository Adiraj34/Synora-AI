from pydantic import BaseModel

class DashboardResponse(BaseModel):
    total_tasks: int
    completed_tasks: int
    pending_tasks: int
    total_habits: int
    completed_habits: int
    total_learning_minutes: int
    productivity_score: int