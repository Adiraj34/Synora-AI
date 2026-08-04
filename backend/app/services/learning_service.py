from app.models.learning_session import LearningSession


def create_session(db, session, current_user):

    new_session = LearningSession(
        subject=session.subject,
        duration=session.duration,
        date=session.date,
        notes=session.notes,
        user_id=current_user.id
    )

    db.add(new_session)
    db.commit()
    db.refresh(new_session)

    return new_session


def get_sessions(db, current_user):

    return db.query(LearningSession).filter(
        LearningSession.user_id == current_user.id
    ).all()


def update_session(
    db,
    session_id,
    session,
    current_user
):

    existing = db.query(LearningSession).filter(
        LearningSession.id == session_id,
        LearningSession.user_id == current_user.id
    ).first()

    if existing is None:
        return None

    existing.subject = session.subject
    existing.duration = session.duration
    existing.date = session.date
    existing.notes = session.notes

    db.commit()
    db.refresh(existing)

    return existing


def delete_session(
    db,
    session_id,
    current_user
):

    session = db.query(LearningSession).filter(
        LearningSession.id == session_id,
        LearningSession.user_id == current_user.id
    ).first()

    if session is None:
        return None

    db.delete(session)
    db.commit()

    return session