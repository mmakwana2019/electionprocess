import os
from functools import lru_cache
from typing import Optional
from google.cloud import translate_v2 as translate

# Initialize Translation Client
# Assumes GOOGLE_APPLICATION_CREDENTIALS environment variable is set
try:
    translate_client = translate.Client()
except Exception as e:
    print(f"Warning: Failed to initialize Translation client: {e}")
    translate_client = None

@lru_cache(maxsize=1000)
def translate_text(target_language: str, text: str) -> str:
    """
    Translates text into the target language using Google Cloud Translation API.
    
    Args:
        target_language (str): ISO 639-1 language code (e.g., 'es', 'fr').
        text (str): The text to translate.
        
    Returns:
        str: The translated text, or original text if translation fails or client is missing.
        
    Efficiency:
        Uses @lru_cache to store the results of recent translations, reducing API latency and cost.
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
