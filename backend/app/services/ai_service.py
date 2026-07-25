import os
import json
import time

from dotenv import load_dotenv
from google import genai
from google.genai import errors as genai_errors

from app.schemas.article_schema import ArticleResponse
from app.schemas.analysis_schema import AnalysisResponse

# ==========================================================
# Load Environment Variables
# ==========================================================

load_dotenv()

api_key = os.getenv("GEMINI_API_KEY") or os.getenv("GOOGLE_API_KEY")

if not api_key:
    raise ValueError(
        "GEMINI_API_KEY not found. Please add it to backend/.env"
    )

print(f"Gemini API Loaded: {api_key[:10]}********")

# ==========================================================
# Gemini Client
# ==========================================================

client = genai.Client(api_key=api_key)


def _generate_with_retry(prompt: str, model_name: str = "gemini-2.5-flash"):
    attempts = 0
    fallback_models = [
        "gemini-2.5-flash",
        "gemini-2.5-flash-lite",
    ]

    while attempts < len(fallback_models):
        active_model = fallback_models[attempts]

        try:
            response = client.models.generate_content(
                model=active_model,
                contents=prompt,
            )
            return response

        except genai_errors.ServerError as exc:
            message = str(exc)
            if "UNAVAILABLE" not in message and "RESOURCE_EXHAUSTED" not in message:
                raise

            if attempts == len(fallback_models) - 1:
                raise

            time.sleep(2 ** attempts)
            attempts += 1

        except genai_errors.ClientError as exc:
            if "429" in str(exc) or "RESOURCE_EXHAUSTED" in str(exc):
                if attempts == len(fallback_models) - 1:
                    raise
                time.sleep(2 ** attempts)
                attempts += 1
                continue

            raise

    raise RuntimeError("Gemini request failed after retry attempts.")


# ==========================================================
# AI Analysis Function
# ==========================================================

def analyze_article(article: ArticleResponse) -> AnalysisResponse:

    prompt = f"""
You are an expert AI Marketing Strategist.

Analyze the article carefully.

Rules:

- Use ONLY information present in the article.
- Do NOT hallucinate.
- Do NOT invent facts.
- Write professional marketing content.
- Return ONLY valid JSON.
- Do NOT use markdown.
- Do NOT wrap JSON inside ```json.
- Do NOT explain anything.

Return EXACTLY this format:

{{
    "summary": "",

    "key_points": [
        "",
        "",
        "",
        "",
        ""
    ],

    "target_audience": "",

    "category": "",

    "linkedin_post": "",

    "twitter_post": ""
}}

LinkedIn Post Requirements

- Professional tone
- Maximum 250 words
- Strong opening hook
- Short paragraphs
- Include 3-5 relevant hashtags
- End with a question or CTA

Twitter/X Post Requirements

- Maximum 280 characters
- Engaging hook
- Maximum 3 hashtags
- No unnecessary emojis

==================================================

ARTICLE TITLE

{article.title}

==================================================

ARTICLE CONTENT

{article.content[:8000]}
"""

    try:

        response = _generate_with_retry(prompt)

        if not response.text:
            raise Exception("Gemini returned an empty response.")

        clean_text = response.text.strip()

        # Remove markdown if Gemini accidentally returns it
        clean_text = clean_text.replace("```json", "")
        clean_text = clean_text.replace("```", "")
        clean_text = clean_text.strip()

        try:
            result = json.loads(clean_text)

        except json.JSONDecodeError:

            print("=" * 80)
            print("INVALID JSON RECEIVED FROM GEMINI")
            print(clean_text)
            print("=" * 80)

            raise Exception("Gemini returned invalid JSON.")

        return AnalysisResponse(**result)

    except Exception as e:

        print("=" * 80)
        print("GEMINI ERROR")
        print(e)
        print("=" * 80)

        raise
def regenerate_section(article, section):

    prompt = f"""
You are an expert Social Media Strategist.

Regenerate ONLY this section:

{section}

Do NOT generate anything else.

TITLE:
{article.title}

CONTENT:
{article.content[:8000]}
"""

    response = _generate_with_retry(prompt)

    return response.text.strip()
