import requests
import json

def test_flask_api():
    """Test the Flask API endpoints"""
    base_url = "http://localhost:5000"
    
    print("🧪 Testing Flask API...")
    
    # Test health endpoint
    try:
        response = requests.get(f"{base_url}/health")
        print(f"✅ Health check: {response.status_code}")
        print(f"   Response: {response.json()}")
    except Exception as e:
        print(f"❌ Health check failed: {e}")
        return False
    
    # Test emotions endpoint
    try:
        response = requests.get(f"{base_url}/emotions")
        print(f"✅ Emotions endpoint: {response.status_code}")
        print(f"   Response: {response.json()}")
    except Exception as e:
        print(f"❌ Emotions endpoint failed: {e}")
        return False
    
    # Test prediction endpoint
    test_texts = [
        "I am so happy today!",
        "I feel very sad and lonely",
        "I am angry about this situation",
        "I love you so much",
        "Wow, I am surprised by this news!"
    ]
    
    for text in test_texts:
        try:
            response = requests.post(
                f"{base_url}/predict",
                json={"text": text},
                headers={"Content-Type": "application/json"}
            )
            print(f"✅ Prediction for '{text}': {response.status_code}")
            result = response.json()
            print(f"   Emotion: {result.get('emotion')} (Confidence: {result.get('confidence')})")
        except Exception as e:
            print(f"❌ Prediction failed for '{text}': {e}")
    
    return True

if __name__ == "__main__":
    test_flask_api()
