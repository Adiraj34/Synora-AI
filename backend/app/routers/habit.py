from fastapi import APIRouter
from fastapi import Depends
from sqlalchemy.orm import Session
from fastapi import HTTPException

from app.database.database import get_db
from app.dependencies import get_current_user
from app.models.user import User
from app.schemas.habit import HabitCreate, HabitResponse
from app.services.habit_service import (
    create_habit,
    delete_habit,
    get_habits,
    update_habit,
    toggle_habit
)

router = APIRouter(
    prefix="/habits",
    tags=["Habits"]
)


@router.post(
    "",
    response_model=HabitResponse,
    status_code=201
)
def add_habit(
    habit: HabitCreate,
    current_user: User = Depends(get_current_user),
    db: Session = Depends(get_db),
    
):
    return create_habit(
        db,
        habit,
        current_user
    )


@router.get("", response_model=list[HabitResponse])
def view_habits(
    current_user: User = Depends(get_current_user),
    db: Session = Depends(get_db)
):
    return get_habits(
        db,
        current_user
    )


@router.put("/{habit_id}", response_model=HabitResponse)
def edit_habit(
    habit_id: int,
    habit: HabitCreate,
    current_user: User = Depends(get_current_user),
    db: Session = Depends(get_db)
):

    updated = update_habit(
        db,
        habit_id,
        habit,
        current_user
    )

    if updated is None:
        raise HTTPException(
            status_code=404,
            detail="Habit not found"
        )

    return updated


@router.delete("/{habit_id}")
def remove_habit(
    habit_id: int,
    current_user: User = Depends(get_current_user),
    db: Session = Depends(get_db)
):

    deleted = delete_habit(
        db,
        habit_id,
        current_user
    )

    if deleted is None: 
        raise HTTPException(
            status_code=404,
            detail="Habit not found"
        )

    return deleted


@router.patch("/{habit_id}/toggle", response_model=HabitResponse)
def toggle_habit_status(
    habit_id: int,
    current_user: User = Depends(get_current_user),
    db: Session = Depends(get_db)
):
    habit = toggle_habit(
        db,
        habit_id,
        current_user
    )
    if habit is None:
        raise HTTPException(
            status_code=404,
            detail="Habit not found"
        )
    return habit