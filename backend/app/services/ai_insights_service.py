import os
import json
from dotenv import load_dotenv
from google import genai
from pathlib import Path

BASE_DIR = Path(__file__).resolve().parents[2]
load_dotenv(BASE_DIR / ".env")


GEMINI_API_KEY = os.getenv("GEMINI_API_KEY")
GEMINI_MODEL = os.getenv(
    "GEMINI_MODEL",
    "gemini-2.5-flash"
)

if not GEMINI_API_KEY:
    raise RuntimeError(
        "GEMINI_API_KEY is not configured"
    )

client = genai.Client(
    api_key=GEMINI_API_KEY
)


import json


def generate_ai_insights(context: str):

    prompt = f"""
You are Synora AI, a personal productivity assistant.

Analyze the user's current productivity data below.

{context}

Generate 1 to 3 useful productivity suggestions.

Each suggestion must contain:

- id
- type
- title
- body
- action
- urgency

type must be one of:
focus
habit
deadline

urgency must be one of:
high
medium
low

Return ONLY valid JSON in this exact format:

{{
  "suggestions": [
    {{
      "id": "unique-id",
      "type": "focus",
      "title": "Suggestion title",
      "body": "Suggestion explanation",
      "action": "Recommended action",
      "urgency": "medium"
    }}
  ]
}}

Do not use markdown.
Do not include ```json.
Do not invent information that is not present in the user's data.
"""

    response = client.models.generate_content(
        model=GEMINI_MODEL,
        contents=prompt
    )

    text = response.text.strip()

    try:
        result = json.loads(text)
        return result.get("suggestions", [])

    except json.JSONDecodeError:
        return []