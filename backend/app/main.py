from fastapi import FastAPI
from fastapi.middleware.cors import CORSMiddleware
from app.database.database import engine
from app.models.task import Task
from app.routers.task import router as task_router
from app.models.user import User
from app.routers.auth import router as auth_router
from app.models.habit import Habit
from app.models.schedule import Schedule
from app.models.learning_session import LearningSession
from app.routers.habit import router as habit_router
from app.routers.schedule import router as schedule_router
from app.routers.learning import router as learning_router
from app.routers.dashboard import router as dashboard_router
from app.routers.daily_plan import router as daily_plan_router
from app.routers import insights

Task.metadata.create_all(bind=engine)
User.metadata.create_all(bind=engine)
Habit.metadata.create_all(bind=engine)
Schedule.metadata.create_all(bind=engine)
LearningSession.metadata.create_all(bind=engine)

app = FastAPI(
    title="Synora AI",
    description="AI Powered Productivity Copilot",
    version="0.2.0",
)

app.add_middleware(
    CORSMiddleware,
    allow_origins=[
        "http://localhost:4028",
    ],
    allow_credentials=True,
    allow_methods=["*"],
    allow_headers=["*"],
)

app.include_router(task_router)
app.include_router(auth_router)
app.include_router(habit_router)
app.include_router(schedule_router)
app.include_router(learning_router)
app.include_router(dashboard_router)
app.include_router(daily_plan_router)
app.include_router(insights.router)

@app.get("/")
def root():
    return {
        "project": "Synora AI",
        "status": "running",
        "version": "0.2.0",
    }
