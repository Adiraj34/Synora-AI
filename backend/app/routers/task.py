from fastapi import APIRouter, Depends, HTTPException
from sqlalchemy.orm import Session
from app.models.task import Task
from app.database.database import get_db
from app.dependencies import get_current_user
from app.models.user import User
from app.schemas.task import (
    TaskCreate,
    TaskProgressUpdate,
    TaskResponse,
    TaskStatusUpdate,
)
from app.services.task_service import (
    create_task,
    delete_task,
    get_tasks,
    toggle_task,
    update_task,
    update_task_progress,
    update_task_status,
)

router = APIRouter(
    prefix="/tasks",
    tags=["Tasks"]
)


@router.post(
    "",
    response_model=TaskResponse,
    status_code=201
)
def add_task(
    task: TaskCreate,
    current_user: User = Depends(get_current_user),
    db: Session = Depends(get_db)
):
    return create_task(
        db,
        task,
        current_user
    )


@router.get(
    "",
    response_model=list[TaskResponse]
)
def view_tasks(
    current_user: User = Depends(get_current_user),
    db: Session = Depends(get_db)
):
    return get_tasks(
        db,
        current_user
    )


@router.delete("/{task_id}")
def remove_task(
    task_id: int,
    current_user: User = Depends(get_current_user),
    db: Session = Depends(get_db)
):
    task = delete_task(
        db,
        task_id,
        current_user
    )

    if task is None:
        raise HTTPException(
            status_code=404,
            detail="Task not found"
        )

    return {
        "message": "Task deleted successfully"
    }


@router.patch(
    "/{task_id}/toggle",
    response_model=TaskResponse
)
def toggle_task_status(
    task_id: int,
    current_user: User = Depends(get_current_user),
    db: Session = Depends(get_db)
):
    task = toggle_task(
        db,
        task_id,
        current_user
    )

    if task is None:
        raise HTTPException(
            status_code=404,
            detail="Task not found"
        )

    return task


@router.patch(
    "/{task_id}/progress",
    response_model=TaskResponse
)
def update_progress(
    task_id: int,
    data: TaskProgressUpdate,
    current_user: User = Depends(get_current_user),
    db: Session = Depends(get_db)
):
    task = update_task_progress(
        db,
        task_id,
        data.progress,
        current_user
    )

    if task is None:
        raise HTTPException(
            status_code=404,
            detail="Task not found"
        )

    return task


@router.patch(
    "/{task_id}/status",
    response_model=TaskResponse
)
def update_status(
    task_id: int,
    data: TaskStatusUpdate,
    current_user: User = Depends(get_current_user),
    db: Session = Depends(get_db)
):
    task = update_task_status(
        db,
        task_id,
        data.status,
        current_user
    )

    if task is None:
        raise HTTPException(
            status_code=404,
            detail="Task not found"
        )

    return task


@router.put(
    "/{task_id}",
    response_model=TaskResponse
)
def edit_task(
    task_id: int,
    task: TaskCreate,
    current_user: User = Depends(get_current_user),
    db: Session = Depends(get_db)
):
    updated = update_task(
        db,
        task_id,
        task,
        current_user
    )

    if updated is None:
        raise HTTPException(
            status_code=404,
            detail="Task not found"
        )

    return updated