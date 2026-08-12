from fastapi import APIRouter, Depends
from sqlalchemy.orm import Session

from app.database.database import get_db
from app.dependencies import get_current_user
from app.models.user import User
from app.services.daily_plan_service import get_daily_plan


router = APIRouter(
    prefix="/daily-plan",
    tags=["Daily Plan"]
)


@router.get("")
def view_daily_plan(
    current_user: User = Depends(get_current_user),
    db: Session = Depends(get_db)
):
    return get_daily_plan(
        db,
        current_user
    )