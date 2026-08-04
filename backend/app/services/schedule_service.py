from app.models.schedule import Schedule


def create_schedule(db, schedule, current_user):

    new_schedule = Schedule(
        title=schedule.title,
        description=schedule.description,
        date=schedule.date,
        start_time=schedule.start_time,
        end_time=schedule.end_time,
        user_id=current_user.id
    )

    db.add(new_schedule)
    db.commit()
    db.refresh(new_schedule)

    return new_schedule


def get_schedules(db, current_user):

    return db.query(Schedule).filter(
        Schedule.user_id == current_user.id
    ).all()


def update_schedule(
    db,
    schedule_id,
    schedule,
    current_user
):

    existing = db.query(Schedule).filter(
        Schedule.id == schedule_id,
        Schedule.user_id == current_user.id
    ).first()

    if existing is None:
        return None

    existing.title = schedule.title
    existing.description = schedule.description
    existing.date = schedule.date
    existing.start_time = schedule.start_time
    existing.end_time = schedule.end_time

    db.commit()
    db.refresh(existing)

    return existing


def delete_schedule(
    db,
    schedule_id,
    current_user
):

    schedule = db.query(Schedule).filter(
        Schedule.id == schedule_id,
        Schedule.user_id == current_user.id
    ).first()

    if schedule is None:
        return None

    db.delete(schedule)
    db.commit()

    return schedule


def toggle_schedule(
    db,
    schedule_id,
    current_user
):

    schedule = db.query(Schedule).filter(
        Schedule.id == schedule_id,
        Schedule.user_id == current_user.id
    ).first()

    if schedule is None:
        return None

    schedule.completed = not schedule.completed

    db.commit()
    db.refresh(schedule)

    return schedule