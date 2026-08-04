from sqlalchemy import Column
from sqlalchemy import Integer
from sqlalchemy import String

from sqlalchemy.orm import relationship

from app.database.database import Base


class User(Base):
    __tablename__ = "users"

    id = Column(
        Integer,
        primary_key=True,
        index=True
    )

    name = Column(String)

    email = Column(
        String,
        unique=True,
        index=True
    )

    password = Column(String)

    tasks = relationship(
        "Task",
        back_populates="owner"
    )

    habits = relationship(
        "Habit",
        back_populates="owner"
    )

    schedules = relationship(
        "Schedule",
        back_populates="owner"
    )

    learning_sessions = relationship(
        "LearningSession",
        back_populates="owner"
    )