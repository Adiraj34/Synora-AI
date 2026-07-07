from fastapi import APIRouter
from fastapi import Depends
from sqlalchemy.orm import Session

from app.database.database import get_db
from app.schemas.schedule import ScheduleCreate
from app.services.schedule_service import (
    create_schedule,
    get_schedules,
    update_schedule,
    delete_schedule
)

router = APIRouter()


@router.post("/schedule")
def add_schedule(
    schedule: ScheduleCreate,
    db: Session = Depends(get_db)
):
    return create_schedule(db, schedule)


@router.get("/schedule")
def view_schedules(
    db: Session = Depends(get_db)
):
    return get_schedules(db)


@router.put("/schedule/{schedule_id}")
def edit_schedule(
    schedule_id: int,
    schedule: ScheduleCreate,
    db: Session = Depends(get_db)
):

    updated = update_schedule(
        db,
        schedule_id,
        schedule
    )

    if updated is None:
        return {"error": "Schedule not found"}

    return updated


@router.delete("/schedule/{schedule_id}")
def remove_schedule(
    schedule_id: int,
    db: Session = Depends(get_db)
):

    deleted = delete_schedule(
        db,
        schedule_id
    )

    if deleted is None:
        return {"error": "Schedule not found"}

    return deleted