import json
import google.generativeai as genai


def generate_variations(content: str):

    prompt = f"""
Create FIVE different versions of this social media post.

Return ONLY valid JSON.

Schema:

{{
  "variations":[
    {{
      "title":"Professional",
      "content":"..."
    }},
    {{
      "title":"Casual",
      "content":"..."
    }},
    {{
      "title":"Educational",
      "content":"..."
    }},
    {{
      "title":"Promotional",
      "content":"..."
    }},
    {{
      "title":"Viral",
      "content":"..."
    }}
  ]
}}

Rules

- Preserve the meaning.
- Don't invent facts.
- Each version should feel different.
- Return JSON only.

Post:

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