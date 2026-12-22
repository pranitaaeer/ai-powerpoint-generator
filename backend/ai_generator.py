
import os
import json
from google import genai
from dotenv import load_dotenv

load_dotenv()

API_KEY = os.getenv("GEMINI_API_KEY")
MODEL = os.getenv("GEMINI_MODEL", "gemini-2.5-flash")

if not API_KEY:
    raise ValueError("GEMINI_API_KEY is missing in .env file")

client = genai.Client(api_key=API_KEY)


def generate_presentation_content(
    topic: str,
    slide_count: int = 8,
    audience: str = "General audience"
):
    prompt = f"""
    Create a professional PowerPoint presentation.

    Topic: {topic}
    Number of slides: {slide_count}
    Target audience: {audience}

    Requirements:
    1. Create a meaningful presentation title and subtitle.
    2. Organize slides in a logical sequence.
    3. Include an introduction and conclusion.
    4. Each slide should have 3-5 concise bullet points.
    5. Avoid unnecessary repetition.
    6. Include useful speaker notes.

    Return ONLY valid JSON in this structure:

    {{
        "presentation_title": "Title",
        "subtitle": "Subtitle",
        "slides": [
            {{
                "section": "Introduction",
                "title": "Slide title",
                "bullets": [
                    "Point 1",
                    "Point 2",
                    "Point 3"
                ],
                "speaker_notes": "Explanation"
            }}
        ]
    }}
    """

    response = client.models.generate_content(
        model=MODEL,
        contents=prompt,
        config={
            "response_mime_type": "application/json"
        }
    )

    try:
        data = json.loads(response.text)

        if not isinstance(data, dict) or not isinstance(data.get("slides"), list):
            raise ValueError("Invalid presentation structure")

        if len(data["slides"]) != slide_count:
            raise ValueError("AI generated an incorrect number of slides")

        for slide in data["slides"]:
            if not all(key in slide for key in ("title", "bullets", "section")):
                raise ValueError("A slide is missing required fields")
            if not isinstance(slide["bullets"], list):
                raise ValueError("Slide bullets must be a list")

        return data

    except (json.JSONDecodeError, TypeError) as error:
        raise ValueError("AI returned invalid JSON") from error
