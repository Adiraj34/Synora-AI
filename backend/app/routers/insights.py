from fastapi import APIRouter, Depends
from sqlalchemy.orm import Session

from app.database.database import get_db
from app.dependencies import get_current_user
from app.models.user import User
from app.services.insights_service import get_insights


router = APIRouter(
    prefix="/insights",
    tags=["Insights"]
)


@router.get("")
def view_insights(
    current_user: User = Depends(get_current_user),
    db: Session = Depends(get_db)
):
    return get_insights(
        db,
        current_user
    )