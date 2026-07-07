from app.models.learning_session import LearningSession


def create_learning_session(db, session):

    new_session = LearningSession(
        subject=session.subject,
        topic=session.topic,
        duration=session.duration,
        session_date=session.session_date,
        notes=session.notes
    )

    db.add(new_session)
    db.commit()
    db.refresh(new_session)

    return new_session


def get_learning_sessions(db):

    return db.query(LearningSession).all()


def update_learning_session(db, session_id, session):

    existing = db.query(LearningSession).filter(
        LearningSession.id == session_id
    ).first()

    if existing is None:
        return None

    existing.subject = session.subject
    existing.topic = session.topic
    existing.duration = session.duration
    existing.session_date = session.session_date
    existing.notes = session.notes

    db.commit()
    db.refresh(existing)

    return existing


def delete_learning_session(db, session_id):

    session = db.query(LearningSession).filter(
        LearningSession.id == session_id
    ).first()

    if session is None:
        return None

    db.delete(session)
    db.commit()

    return session