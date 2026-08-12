from app.models.task import Task
from app.models.habit import Habit
from app.models.schedule import Schedule

from app.services.ai_insights_service import (
    generate_ai_insights
)


def get_insights(db, current_user):

    # Get incomplete habits
    habits = (
        db.query(Habit)
        .filter(
            Habit.user_id == current_user.id,
            Habit.completed == False
        )
        .all()
    )

    # Get incomplete tasks
    tasks = (
        db.query(Task)
        .filter(
            Task.user_id == current_user.id,
            Task.completed == False
        )
        .all()
    )

    # Get incomplete schedules
    schedules = (
        db.query(Schedule)
        .filter(
            Schedule.user_id == current_user.id,
            Schedule.completed == False
        )
        .order_by(
            Schedule.date,
            Schedule.start_time
        )
        .all()
    )

    # Build context for Gemini
    context = f"""
User productivity data:

Incomplete habits:
"""

    for habit in habits:
        context += f"""
- {habit.title}
"""

    context += """

Incomplete tasks:
"""

    for task in tasks:
        context += f"""
- {task.title}
"""

    context += """

Upcoming schedules:
"""

    for schedule in schedules:
        context += f"""
- {schedule.title}
  Date: {schedule.date}
  Start: {schedule.start_time}
  End: {schedule.end_time}
"""

    # Ask Gemini for suggestions
    insights = generate_ai_insights(context)

    return insights