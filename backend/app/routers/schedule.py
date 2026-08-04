from fastapi import APIRouter
from fastapi import Depends
from fastapi import HTTPException
from sqlalchemy.orm import Session

from app.database.database import get_db
from app.dependencies import get_current_user
from app.models.user import User
from app.schemas.schedule import (
    ScheduleCreate,
    ScheduleResponse
)
from app.services.schedule_service import (
    create_schedule,
    get_schedules,
    update_schedule,
    delete_schedule,
    toggle_schedule
)

router = APIRouter(
    prefix="/schedule",
    tags=["Schedule"]
)


@router.post(
    "",
    response_model=ScheduleResponse,
    status_code=201
)
def add_schedule(
    schedule: ScheduleCreate,
    current_user: User = Depends(get_current_user),
    db: Session = Depends(get_db)
):

    return create_schedule(
        db,
        schedule,
        current_user
    )


@router.get(
    "",
    response_model=list[ScheduleResponse]
)
def view_schedule(
    current_user: User = Depends(get_current_user),
    db: Session = Depends(get_db)
):

    return get_schedules(
        db,
        current_user
    )


@router.put(
    "/{schedule_id}",
    response_model=ScheduleResponse
)
def edit_schedule(
    schedule_id: int,
    schedule: ScheduleCreate,
    current_user: User = Depends(get_current_user),
    db: Session = Depends(get_db)
):

    updated = update_schedule(
        db,
        schedule_id,
        schedule,
        current_user
    )

    if updated is None:
        raise HTTPException(
            status_code=404,
            detail="Schedule not found"
        )

    return updated


@router.delete("/{schedule_id}")
def remove_schedule(
    schedule_id: int,
    current_user: User = Depends(get_current_user),
    db: Session = Depends(get_db)
):

    deleted = delete_schedule(
        db,
        schedule_id,
        current_user
    )

    if deleted is None:
        raise HTTPException(
            status_code=404,
            detail="Schedule not found"
        )

    return deleted


@router.patch(
    "/{schedule_id}/toggle",
    response_model=ScheduleResponse
)
def toggle_schedule_status(
    schedule_id: int,
    current_user: User = Depends(get_current_user),
    db: Session = Depends(get_db)
):

    schedule = toggle_schedule(
        db,
        schedule_id,
        current_user
    )

    if schedule is None:
        raise HTTPException(
            status_code=404,
            detail="Schedule not found"
        )

    return schedule