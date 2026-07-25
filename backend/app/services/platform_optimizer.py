import google.generativeai as genai


def optimize_for_platform(content: str, platform: str):

    prompts = {
        "linkedin": """
Rewrite this for LinkedIn.

Requirements:
- Professional tone
- 150–300 words
- Strong opening
- Bullet points where appropriate
- End with a discussion question
- Include 3–5 relevant hashtags
""",
        "twitter": """
Rewrite this for X (Twitter).

Requirements:
- Maximum 280 characters
- Concise and engaging
- Include 1–2 hashtags
- Encourage interaction
""",
        "instagram": """
Rewrite this for Instagram.

Requirements:
- Friendly and engaging
- Add emojis naturally
- Include a call to action
- Include 8–12 relevant hashtags
""",
        "facebook": """
Rewrite this for Facebook.

Requirements:
- Conversational tone
- Medium length
- Encourage comments
- Include 2–4 hashtags
""",
        "threads": """
Rewrite this for Threads.

Requirements:
- Casual and conversational
- Thought-provoking
- End with a question
- Minimal hashtags
"""
    }

    prompt = f"""
{prompts.get(platform.lower(), prompts['linkedin'])}

Do not invent facts.
Keep the original meaning.

Content:
{content}
"""

    try:
        model = genai.GenerativeModel("gemini-2.5-flash")
        response = model.generate_content(prompt)
        return response.text.strip()
    except Exception as exc:
        print(f"Gemini platform optimization failed: {exc}")
        return content.strip()