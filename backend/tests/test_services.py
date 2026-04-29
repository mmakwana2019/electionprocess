import pytest
from unittest.mock import MagicMock, patch
from app.services.translation import translate_text
from app.services.vertex_ai import get_civic_answer

def test_translate_text_fallback():
    """Test that translation falls back to original text when client is None."""
    with patch('app.services.translation.translate_client', None):
        text = "Hello"
        assert translate_text("es", text) == text

@patch('app.services.translation.translate_client')
def test_translate_text_success(mock_client):
    """Test successful translation."""
    mock_client.translate.return_value = {"translatedText": "Hola"}
    assert translate_text("es", "Hello") == "Hola"
    mock_client.translate.assert_called_once_with("Hello", target_language="es")

def test_vertex_ai_fallback():
    """Test that Vertex AI falls back to error message when model is None."""
    with patch('app.services.vertex_ai.model', None):
        answer = get_civic_answer("How to vote?")
        assert "unavailable" in answer.lower()

@patch('app.services.vertex_ai.model')
def test_vertex_ai_success(mock_model):
    """Test successful AI response."""
    mock_response = MagicMock()
    mock_response.text = "You can vote online or by mail."
    mock_model.generate_content.return_value = mock_response
    
    answer = get_civic_answer("How to vote?", "en")
    assert answer == "You can vote online or by mail."
    mock_model.generate_content.assert_called_once()
