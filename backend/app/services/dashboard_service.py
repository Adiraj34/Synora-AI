from app.models.task import Task
from app.models.habit import Habit
from app.models.schedule import Schedule
from app.models.learning_session import LearningSession


def get_dashboard(
    db,
    current_user
):

    tasks = (
        db.query(Task)
        .filter(Task.user_id == current_user.id)
        .all()
    )

    habits = (
        db.query(Habit)
        .filter(Habit.user_id == current_user.id)
        .all()
    )

    schedules = (
        db.query(Schedule)
        .filter(Schedule.user_id == current_user.id)
        .all()
    )

    learning_sessions = (
        db.query(LearningSession)
        .filter(
            LearningSession.user_id == current_user.id
        )
        .all()
    )

    total_tasks = len(tasks)

    completed_tasks = sum(
        1 for task in tasks if task.completed
    )

    total_habits = len(habits)

    completed_habits = sum(
        1 for habit in habits if habit.completed
    )

    max_streak = max(
        [habit.streak for habit in habits],
        default=0
    )

    total_learning_minutes = sum(
        session.duration
        for session in learning_sessions
    )

    upcoming_schedule = len(
        [
            schedule
            for schedule in schedules
            if not schedule.completed
        ]
    )

    productivity_score = 50

    if total_tasks > 0:
        productivity_score += (
            completed_tasks / total_tasks
        ) * 20

    if total_habits > 0:
        productivity_score += (
            completed_habits / total_habits
        ) * 20

    productivity_score += min(
        max_streak,
        10
    )

    productivity_score = round(
        min(productivity_score, 100)
    )

    return {

        "user": {

            "name": current_user.name,

            "email": current_user.email

        },

        "tasks": {

            "completed": completed_tasks,

            "total": total_tasks

        },

        "habits": {

            "completed": completed_habits,

            "total": total_habits,

            "streak": max_streak

        },

        "learning": {

            "minutes": total_learning_minutes,

            "hours": round(
                total_learning_minutes / 60,
                1
            )

        },

        "schedule": {

            "pending": upcoming_schedule

        },

        "score": productivity_score

    }