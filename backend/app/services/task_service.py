import json

from app.models.task import Task


def serialize_task_tags(tags):
    return json.dumps(tags or [])


def deserialize_task_tags(tags):
    if not tags:
        return []

    if isinstance(tags, list):
        return tags

    try:
        return json.loads(tags)
    except (json.JSONDecodeError, TypeError):
        return []

  


def create_task(db, task, current_user):
    new_task = Task(
        title=task.title,
        description=task.description,
        priority=task.priority,
        status=task.status,
        due_date=task.due_date,
        tags=serialize_task_tags(task.tags),
        estimated_time=task.estimated_time,
        progress=task.progress,
        project=task.project,
        completed=(task.status == "completed"),
        user_id=current_user.id,
    )

    db.add(new_task)
    db.commit()
    db.refresh(new_task)

    return new_task


def get_tasks(db, current_user):
    tasks = (
        db.query(Task)
        .filter(Task.user_id == current_user.id)
        .all()
    )

    for task in tasks:
        task.tags = deserialize_task_tags(task.tags)

    return tasks


def delete_task(db, task_id, current_user):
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


def update_task(db, task_id, task, current_user):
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
    existing_task.tags = serialize_task_tags(task.tags)
    existing_task.estimated_time = task.estimated_time
    existing_task.progress = task.progress
    existing_task.project = task.project

    existing_task.completed = (
        task.status == "completed"
    )

    db.commit()
    db.refresh(existing_task)

    return existing_task


def toggle_task(db, task_id, current_user):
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
        task.progress = 100
        task.status = "completed"
    else:
        task.progress = min(task.progress, 99)

        if task.status == "completed":
            task.status = "todo"

    db.commit()
    db.refresh(task)

    return task


def update_task_progress(
    db,
    task_id,
    progress,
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

    task.progress = progress

    if progress == 100:
        task.completed = True
        task.status = "completed"

    else:
        task.completed = False

        if task.status == "completed":
            task.status = "inprogress"

    db.commit()
    db.refresh(task)

    return task


def update_task_status(
    db,
    task_id,
    status,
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

    task.status = status

    if status == "completed":
        task.completed = True
        task.progress = 100
    else:
        task.completed = False

    db.commit()
    db.refresh(task)

    return task