import os
from google.cloud import translate_v2 as translate

# Initialize Translation Client
# Assumes GOOGLE_APPLICATION_CREDENTIALS environment variable is set
try:
    translate_client = translate.Client()
except Exception as e:
    print(f"Warning: Failed to initialize Translation client: {e}")
    translate_client = None

def translate_text(target_language: str, text: str) -> str:
    """
    Translates text into the target language using Google Cloud Translation API.
    Returns original text if API is not configured or translation fails.
    """
    if not translate_client or not text:
        return text
        
    if isinstance(text, bytes):
        text = text.decode("utf-8")

    try:
        # Use target_language as passed (e.g., 'es', 'fr')
        result = translate_client.translate(text, target_language=target_language)
        return result["translatedText"]
    except Exception as e:
        # Log error and return original text as fallback
        print(f"Translation error for language '{target_language}': {e}")
        return text
