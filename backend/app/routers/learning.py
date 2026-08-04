from fastapi import APIRouter
from fastapi import Depends
from fastapi import HTTPException
from sqlalchemy.orm import Session

from app.database.database import get_db
from app.dependencies import get_current_user
from app.models.user import User

from app.schemas.learning_session import (
    LearningSessionCreate,
    LearningSessionResponse
)

from app.services.learning_service import (
    create_session,
    get_sessions,
    update_session,
    delete_session
)

router = APIRouter(
    prefix="/learning",
    tags=["Learning"]
)


@router.post(
    "",
    response_model=LearningSessionResponse,
    status_code=201
)
def add_session(
    session: LearningSessionCreate,
    current_user: User = Depends(get_current_user),
    db: Session = Depends(get_db)
):

    return create_session(
        db,
        session,
        current_user
    )


@router.get(
    "",
    response_model=list[LearningSessionResponse]
)
def view_sessions(
    current_user: User = Depends(get_current_user),
    db: Session = Depends(get_db)
):

    return get_sessions(
        db,
        current_user
    )


@router.put(
    "/{session_id}",
    response_model=LearningSessionResponse
)
def edit_session(
    session_id: int,
    session: LearningSessionCreate,
    current_user: User = Depends(get_current_user),
    db: Session = Depends(get_db)
):

    updated = update_session(
        db,
        session_id,
        session,
        current_user
    )

    if updated is None:
        raise HTTPException(
            status_code=404,
            detail="Session not found"
        )

    return updated


@router.delete("/{session_id}")
def remove_session(
    session_id: int,
    current_user: User = Depends(get_current_user),
    db: Session = Depends(get_db)
):

    deleted = delete_session(
        db,
        session_id,
        current_user
    )

    if deleted is None:
        raise HTTPException(
            status_code=404,
            detail="Session not found"
        )

    return deleted