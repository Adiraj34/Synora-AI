from app.services.ai_insights_service import generate_ai_insights


result = generate_ai_insights(
    """
    User has one incomplete habit:
    Study Python.

    User has one incomplete task:
    Complete dashboard.

    User has one upcoming schedule:
    Synora API Development at 18:00.
    """
)

print(result)