from app.models.schedule import Schedule


def create_schedule(db, schedule):

    new_schedule = Schedule(
        title=schedule.title,
        description=schedule.description,
        date=schedule.date,
        start_time=schedule.start_time,
        end_time=schedule.end_time,
        priority=schedule.priority
    )

    db.add(new_schedule)
    db.commit()
    db.refresh(new_schedule)

    return new_schedule


def get_schedules(db):

    return db.query(Schedule).all()


def update_schedule(db, schedule_id, schedule):

    existing_schedule = db.query(Schedule).filter(
        Schedule.id == schedule_id
    ).first()

    if existing_schedule is None:
        return None

    existing_schedule.title = schedule.title
    existing_schedule.description = schedule.description
    existing_schedule.date = schedule.date
    existing_schedule.start_time = schedule.start_time
    existing_schedule.end_time = schedule.end_time
    existing_schedule.priority = schedule.priority

    db.commit()
    db.refresh(existing_schedule)

    return existing_schedule


def delete_schedule(db, schedule_id):

    schedule = db.query(Schedule).filter(
        Schedule.id == schedule_id
    ).first()

    if schedule is None:
        return None

    db.delete(schedule)
    db.commit()

    return schedule