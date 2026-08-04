from app.models.habit import Habit
from datetime import datetime

def create_habit(
    db,
    habit,
    current_user
):

    new_habit = Habit(
        title=habit.title,
        user_id=current_user.id
    )

    db.add(new_habit)
    db.commit()
    db.refresh(new_habit)

    return new_habit


def get_habits(
    db,
    current_user
):

    return (
        db.query(Habit)
        .filter(
            Habit.user_id == current_user.id
        )
        .all()
    )


def delete_habit(
    db,
    habit_id,
    current_user
):

    habit = (
        db.query(Habit)
        .filter(
            Habit.id == habit_id,
            Habit.user_id == current_user.id
        )
        .first()
    )

    if habit is None:
        return None

    db.delete(habit)
    db.commit()

    return habit


def update_habit(
    db,
    habit_id,
    habit,
    current_user
):

    existing = (
        db.query(Habit)
        .filter(
            Habit.id == habit_id,
            Habit.user_id == current_user.id
        )
        .first()
    )

    if existing is None:
        return None

    existing.title = habit.title

    db.commit()
    db.refresh(existing)

    return existing



def toggle_habit(

    db,

    habit_id,

    current_user

):

    habit = (

        db.query(Habit)

        .filter(

            Habit.id == habit_id,

            Habit.user_id == current_user.id

        )

        .first()

    )

    if habit is None:

        return None

    habit.completed = not habit.completed

    if habit.completed:

        habit.streak += 1

    else:

        habit.streak = 0

    habit.updated_at = datetime.utcnow()

    db.commit()

    db.refresh(habit)

    return habit