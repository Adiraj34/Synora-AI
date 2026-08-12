from datetime import date

from app.models.task import Task
from app.models.habit import Habit
from app.models.schedule import Schedule


def get_daily_plan(db, current_user):

    today = date.today()


    # Get today's schedules
    schedules = (
        db.query(Schedule)
        .filter(
            Schedule.user_id == current_user.id,
            Schedule.date == today
        )
        .order_by(Schedule.start_time)
        .all()
    )


    # Get user's incomplete tasks
    tasks = (
        db.query(Task)
        .filter(
            Task.user_id == current_user.id,
            Task.completed == False
        )
        .all()
    )

    # Get user's incomplete habits
    habits = (
        db.query(Habit)
        .filter(
            Habit.user_id == current_user.id,
            Habit.completed == False
        )
        .all()
    )

    plan = []


    # Add schedules
    for schedule in schedules:

        start = schedule.start_time
        end = schedule.end_time

        status = (
            "done"
            if schedule.completed
            else "upcoming"
        )

        plan.append({
            "id": f"schedule-{schedule.id}",
            "time": start,
            "title": schedule.title,
            "type": "schedule",
            "status": status,
            "duration": f"{start} - {end}",
            "tag": "Schedule",
            "tagColor": "text-primary bg-primary/10"
        })


    # Add incomplete tasks
    for task in tasks:

        plan.append({
            "id": f"task-{task.id}",
            "time": "--",
            "title": task.title,
            "type": "task",
            "status": "upcoming",
            "duration": "--",
            "tag": "Task",
            "tagColor": "text-primary bg-primary/10"
        })


    # Add incomplete habits
    for habit in habits:

        plan.append({
            "id": f"habit-{habit.id}",
            "time": "--",
            "title": habit.title,
            "type": "habit",
            "status": "upcoming",
            "duration": "--",
            "tag": "Habit",
            "tagColor": "text-accent bg-accent/10"
        })

    return plan