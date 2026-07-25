import json
import google.generativeai as genai


def analyze_content_quality(content: str, platform: str):
    prompt = f"""
Evaluate this social media post for {platform}.

Return ONLY valid JSON.

Schema:

{{
  "overall_score": 0,
  "readability_score": 0,
  "grammar_score": 0,
  "engagement_score": 0,
  "platform_score": 0,
  "sentiment": "",
  "has_call_to_action": true,
  "strengths": [],
  "improvements": []
}}

Rules:

- Scores must be integers between 0 and 100.
- Sentiment must be Positive, Neutral or Negative.
- Include 3 strengths.
- Include 3 improvement suggestions.
- Return JSON only.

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