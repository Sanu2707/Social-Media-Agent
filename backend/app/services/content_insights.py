import json
import google.generativeai as genai


def generate_content_insights(content: str):
    prompt = f"""
Analyze the following social media content.

Return ONLY valid JSON in this format:

{{
  "hashtags": ["#AI"],
  "emojis": ["🤖"],
  "engagement_score": 90,
  "suggestion": "Add a question to improve engagement."
}}

Rules:
- Return 5-10 relevant hashtags.
- Return 3-5 appropriate emojis.
- Engagement score must be between 0 and 100.
- Do not include markdown or explanations.

Content:
{content}
"""

    model = genai.GenerativeModel("gemini-2.5-flash")
    response = model.generate_content(prompt)

    text = response.text.strip()

    if text.startswith("```json"):
        text = text.replace("```json", "").replace("```", "").strip()
    elif text.startswith("```"):
        text = text.replace("```", "").strip()

    return json.loads(text)