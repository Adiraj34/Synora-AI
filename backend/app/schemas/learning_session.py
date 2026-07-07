from pydantic import BaseModel


class LearningSessionCreate(BaseModel):

    subject: str

    topic: str

    duration: int

    session_date: str

    notes: str