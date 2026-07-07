from fastapi import APIRouter
from fastapi import Depends
from sqlalchemy.orm import Session

from app.database.database import get_db
from app.schemas.learning_session import LearningSessionCreate
from app.services.learning_service import (
    create_learning_session,
    get_learning_sessions,
    update_learning_session,
    delete_learning_session
)

router = APIRouter()


@router.post("/learning")
def add_learning_session(
    session: LearningSessionCreate,
    db: Session = Depends(get_db)
):
    return create_learning_session(db, session)


@router.get("/learning")
def view_learning_sessions(
    db: Session = Depends(get_db)
):
    return get_learning_sessions(db)


@router.put("/learning/{session_id}")
def edit_learning_session(
    session_id: int,
    session: LearningSessionCreate,
    db: Session = Depends(get_db)
):

    updated = update_learning_session(
        db,
        session_id,
        session
    )

    if updated is None:
        return {"error": "Learning session not found"}

    return updated


@router.delete("/learning/{session_id}")
def remove_learning_session(
    session_id: int,
    db: Session = Depends(get_db)
):

    deleted = delete_learning_session(
        db,
        session_id
    )

    if deleted is None:
        return {"error": "Learning session not found"}

    return deleted