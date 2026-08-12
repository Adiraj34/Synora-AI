from datetime import datetime
import json

from app.models.task import Task


def serialize_tags(tags):
    """
    Convert Python list of tags into JSON text
    for SQLite storage.
    """
    return json.dumps(tags or [])


def deserialize_tags(task):
    """
    Convert JSON text stored in SQLite back into
    a Python list for the API response.
    """
    try:
        task.tags = json.loads(task.tags) if task.tags else []
    except (json.JSONDecodeError, TypeError):
        task.tags = []

    return task


def create_task(db, task, current_user):

    new_task = Task(
        title=task.title,
        description=task.description,
        priority=task.priority,
        status=task.status,
        due_date=task.due_date,
        tags=serialize_tags(task.tags),
        estimated_time=task.estimated_time,
        progress=task.progress,
        project=task.project,
        completed=task.status == "completed",
        user_id=current_user.id,
        created_at=datetime.utcnow(),
        updated_at=datetime.utcnow(),
    )

    db.add(new_task)
    db.commit()
    db.refresh(new_task)

    return deserialize_tags(new_task)


def get_tasks(db, current_user):

    tasks = (
        db.query(Task)
        .filter(
            Task.user_id == current_user.id
        )
        .all()
    )

    return [
        deserialize_tags(task)
        for task in tasks
    ]


def delete_task(
    db,
    task_id,
    current_user
):

    task = (
        db.query(Task)
        .filter(
            Task.id == task_id,
            Task.user_id == current_user.id
        )
        .first()
    )

    if task is None:
        return None

    db.delete(task)
    db.commit()

    return task


def update_task(
    db,
    task_id,
    task,
    current_user
):

    existing_task = (
        db.query(Task)
        .filter(
            Task.id == task_id,
            Task.user_id == current_user.id
        )
        .first()
    )

    if existing_task is None:
        return None

    existing_task.title = task.title
    existing_task.description = task.description
    existing_task.priority = task.priority
    existing_task.status = task.status
    existing_task.due_date = task.due_date
    existing_task.tags = serialize_tags(task.tags)
    existing_task.estimated_time = task.estimated_time
    existing_task.progress = task.progress
    existing_task.project = task.project

    existing_task.completed = (
        task.status == "completed"
    )

    existing_task.updated_at = datetime.utcnow()

    db.commit()
    db.refresh(existing_task)

    return deserialize_tags(existing_task)


def toggle_task(
    db,
    task_id,
    current_user
):

    task = (
        db.query(Task)
        .filter(
            Task.id == task_id,
            Task.user_id == current_user.id
        )
        .first()
    )

    if task is None:
        return None

    task.completed = not task.completed

    if task.completed:
        task.status = "completed"
        task.progress = 100
    else:
        task.status = "todo"

    task.updated_at = datetime.utcnow()

    db.commit()
    db.refresh(task)

    return deserialize_tags(task)