from flask import Flask, request, jsonify
import pickle
import re
import nltk
from nltk.corpus import stopwords
from nltk.stem import WordNetLemmatizer
import numpy as np

app = Flask(__name__)

# Download NLTK data if not already downloaded
try:
    nltk.data.find('tokenizers/punkt')
except LookupError:
    nltk.download('punkt')

try:
    nltk.data.find('corpora/stopwords')
except LookupError:
    nltk.download('stopwords')

try:
    nltk.data.find('corpora/wordnet')
except LookupError:
    nltk.download('wordnet')

# Load the trained model and vectorizer
try:
    with open('model.pkl', 'rb') as model_file:
        model = pickle.load(model_file)
    
    with open('vectorizer.pkl', 'rb') as vectorizer_file:
        vectorizer = pickle.load(vectorizer_file)
    
    print("Model and vectorizer loaded successfully!")
except Exception as e:
    print(f"Error loading model/vectorizer: {e}")
    model = None
    vectorizer = None

# Initialize text preprocessing components
lemmatizer = WordNetLemmatizer()
stop_words = set(stopwords.words('english'))

def clean_text(text):
    """Preprocess text the same way as training data"""
    text = text.lower()
    text = re.sub(r'[^a-zA-Z]', ' ', text)
    words = text.split()
    words = [lemmatizer.lemmatize(word) for word in words if word not in stop_words]
    return " ".join(words)

def get_emoji(emotion):
    """Get emoji for each emotion"""
    emotion_emojis = {
        'happiness': '😄',
        'sadness': '😢',
        'anger': '😡',
        'love': '❤️',
        'surprise': '😲'
    }
    return emotion_emojis.get(emotion, '😐')

@app.route('/predict', methods=['POST'])
def predict():
    """Predict emotion from input text"""
    try:
        if model is None or vectorizer is None:
            return jsonify({'error': 'Model not loaded'}), 500
        
        data = request.get_json()
        
        if not data or 'text' not in data:
            return jsonify({'error': 'No text provided'}), 400
        
        text = data['text']
        
        if not text.strip():
            return jsonify({'error': 'Empty text provided'}), 400
        
        # Preprocess the text
        cleaned_text = clean_text(text)
        
        # Transform using the same vectorizer
        text_vector = vectorizer.transform([cleaned_text])
        
        # Make prediction
        prediction = model.predict(text_vector)[0]
        
        # Get confidence score (probability)
        probabilities = model.predict_proba(text_vector)[0]
        confidence = float(np.max(probabilities))
        
        # Get all class probabilities for debugging
        class_probabilities = {
            emotion: float(prob) 
            for emotion, prob in zip(model.classes_, probabilities)
        }
        
        response = {
            'emotion': prediction,
            'confidence': round(confidence, 3),
            'emoji': get_emoji(prediction),
            'all_probabilities': class_probabilities
        }
        
        return jsonify(response)
    
    except Exception as e:
        return jsonify({'error': f'Prediction failed: {str(e)}'}), 500

@app.route('/health', methods=['GET'])
def health_check():
    """Health check endpoint"""
    return jsonify({
        'status': 'healthy',
        'model_loaded': model is not None,
        'vectorizer_loaded': vectorizer is not None
    })

@app.route('/emotions', methods=['GET'])
def get_emotions():
    """Get list of supported emotions"""
    if model is None:
        return jsonify({'error': 'Model not loaded'}), 500
    
    return jsonify({
        'emotions': list(model.classes_),
        'emoji_mapping': {
            'happiness': '😄',
            'sadness': '😢',
            'anger': '😡',
            'love': '❤️',
            'surprise': '😲'
        }
    })

if __name__ == '__main__':
    app.run(debug=True, host='0.0.0.0', port=5000)
