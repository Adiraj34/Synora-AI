from app.models.task import Task

def create_task(
    db,
    task,
    current_user
):
    new_task = Task(
        title=task.title,
        priority=task.priority,
        completed=False,
        user_id=current_user.id
    )
    db.add(new_task)
    db.commit()
    db.refresh(new_task)
    return new_task


def get_tasks(
    db,
    current_user
):
    return (
        db.query(Task)
        .filter(
            Task.user_id == current_user.id
        )
        .all()
    )

def delete_task(
    db,
    task_id,
    current_user
):
    task = (
        db.query(Task).filter(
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
    existing_task.priority = task.priority
    db.commit()
    db.refresh(existing_task)
    return existing_task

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

    db.commit()
    db.refresh(task)

    return task