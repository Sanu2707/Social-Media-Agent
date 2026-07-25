import google.generativeai as genai


def rewrite_content(content: str, tone: str):

    prompt = f"""
Rewrite the following social media post.

Tone:
{tone}

Rules:
- Preserve the original meaning.
- Do not invent new facts.
- Improve readability.
- Return only the rewritten post.

Content:
{content}
"""

    try:
        model = genai.GenerativeModel("gemini-2.5-flash")
        response = model.generate_content(prompt)
        return response.text.strip()
    except Exception as exc:
        print(f"Gemini rewrite failed: {exc}")
        return content.strip()