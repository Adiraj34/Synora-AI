from sqlalchemy import Column
from sqlalchemy import Integer
from sqlalchemy import String
from sqlalchemy import Date
from sqlalchemy import ForeignKey
from sqlalchemy import DateTime
from sqlalchemy.orm import relationship
from datetime import datetime

from app.database.database import Base


class LearningSession(Base):
    __tablename__ = "learning_sessions"

    id = Column(
        Integer,
        primary_key=True,
        index=True
    )

    subject = Column(String)

    duration = Column(Integer)

    date = Column(Date)

    notes = Column(
        String,
        nullable=True
    )

    created_at = Column(
        DateTime,
        default=datetime.utcnow
    )

    updated_at = Column(
        DateTime,
        default=datetime.utcnow,
        onupdate=datetime.utcnow
    )

    user_id = Column(
        Integer,
        ForeignKey("users.id")
    )

    owner = relationship(
        "User",
        back_populates="learning_sessions"
    )
