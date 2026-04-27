# EmoSense - Emotion Detection Web Application

A modern web application that detects human emotions from text using Natural Language Processing (NLP) and machine learning.

## 🎯 Features

- **Real-time Emotion Detection**: Analyze text and detect emotions (happiness, sadness, anger, love, surprise)
- **Beautiful UI**: Modern, responsive interface with dark mode support
- **Confidence Scores**: Get prediction confidence percentages
- **History Tracking**: View your emotion analysis history
- **Emoji Integration**: Visual emotion representation with emojis
- **Fast Response**: Sub-2 second prediction times

## 🏗️ Architecture

```
Frontend (React) → Backend (Node.js/Express) → ML Model (Python/Flask)
```

### Components

1. **Frontend**: React.js with Tailwind CSS
2. **Backend**: Node.js with Express.js
3. **ML API**: Python Flask with scikit-learn
4. **Model**: Logistic Regression with TF-IDF vectorization

## 📁 Project Structure

```
NLP/
├── model.pkl                          # Trained ML model
├── vectorizer.pkl                     # TF-IDF vectorizer
├── tweet_emotions.csv                 # Dataset
├── flask_api.py                       # Python Flask API
├── requirements.txt                   # Python dependencies
├── backend/                           # Node.js backend
│   ├── package.json
│   ├── server.js
│   └── .env.example
├── frontend/                          # React frontend
│   ├── package.json
│   ├── public/
│   ├── src/
│   ├── tailwind.config.js
│   └── postcss.config.js
└── README.md
```

## 🚀 Getting Started

### Prerequisites

- Python 3.8+
- Node.js 16+
- npm or yarn

### 1. Setup Python ML API

```bash
# Install Python dependencies
pip install -r requirements.txt

# Start the Flask API
python flask_api.py
```

The Flask API will run on `http://localhost:5000`

### 2. Setup Node.js Backend

```bash
# Navigate to backend directory
cd backend

# Install Node.js dependencies
npm install

# Create environment file
cp .env.example .env

# Start the backend server
npm start
```

The backend will run on `http://localhost:3001`

### 3. Setup React Frontend

```bash
# Navigate to frontend directory
cd frontend

# Install React dependencies
npm install

# Start the development server
npm start
```

The frontend will run on `http://localhost:3000`

## 📡 API Endpoints

### Backend API (Node.js)

- `GET /api/health` - Health check
- `GET /api/emotions` - Get supported emotions
- `POST /api/predict` - Predict emotion from text

#### Predict Request
```json
{
  "text": "I feel amazing today!"
}
```

#### Predict Response
```json
{
  "emotion": "happiness",
  "confidence": 0.87,
  "emoji": "😄",
  "timestamp": "2024-01-01T12:00:00.000Z",
  "input_text": "I feel amazing today!"
}
```

### ML API (Python Flask)

- `GET /health` - Health check
- `GET /emotions` - Get supported emotions
- `POST /predict` - ML prediction endpoint

## 🧠 Model Details

- **Algorithm**: Logistic Regression
- **Feature Extraction**: TF-IDF (max_features = 5000)
- **Preprocessing**: Lowercasing, special character removal, stopwords, lemmatization
- **Classes**: happiness, sadness, anger, love, surprise
- **Dataset**: Tweet Emotion Dataset

## 🎨 UI Features

- **Dark Mode**: Toggle between light and dark themes
- **Responsive Design**: Works on desktop, tablet, and mobile
- **Loading States**: Visual feedback during processing
- **Error Handling**: User-friendly error messages
- **History**: Local storage of recent analyses
- **Emoji Display**: Visual emotion representation

## 🔧 Configuration

### Environment Variables (Backend)

Create a `.env` file in the `backend` directory:

```env
PORT=3001
PYTHON_API_URL=http://localhost:5000
```

### Environment Variables (Frontend)

Create a `.env` file in the `frontend` directory:

```env
REACT_APP_API_URL=http://localhost:3001/api
```

## 🧪 Testing

### Test the API

```bash
# Test health endpoint
curl http://localhost:3001/api/health

# Test prediction endpoint
curl -X POST http://localhost:3001/api/predict \
  -H "Content-Type: application/json" \
  -d '{"text": "I am so happy today!"}'
```

## 📦 Deployment

### Frontend (Vercel/Netlify)

1. Build the React app: `npm run build`
2. Deploy the `build` folder to your hosting platform

### Backend (Render/Heroku)

1. Set environment variables
2. Deploy the Node.js application
3. Ensure the Python API is also deployed or use a serverless function

### ML API Options

1. **Serverless**: Convert to AWS Lambda/Google Cloud Function
2. **Container**: Dockerize and deploy to cloud
3. **PaaS**: Deploy to Python-specific hosting

## 🔒 Security Features

- Rate limiting (100 requests per 15 minutes)
- Input validation and sanitization
- CORS configuration
- Helmet.js security headers
- Request timeout handling

## 🚀 Future Enhancements

- [ ] Add more emotion categories
- [ ] Multilingual support
- [ ] Deep learning models (GRU, BERT)
- [ ] Real-time sentiment tracking
- [ ] Voice input support
- [ ] Export analysis reports
- [ ] Integration with social media APIs

## 🐛 Troubleshooting

### Common Issues

1. **Python API not responding**: Check if Flask server is running on port 5000
2. **CORS errors**: Ensure backend CORS is configured correctly
3. **Model loading errors**: Verify `model.pkl` and `vectorizer.pkl` exist
4. **Port conflicts**: Change ports in environment files if needed

### Logs

- Python API logs: Console output from `flask_api.py`
- Backend logs: Console output from `server.js`
- Frontend logs: Browser developer console

## 📄 License

This project is licensed under the ISC License.

## 🤝 Contributing

1. Fork the repository
2. Create a feature branch
3. Make your changes
4. Add tests if applicable
5. Submit a pull request

## 📞 Support

For issues and questions:
- Check the troubleshooting section
- Review the API documentation
- Create an issue in the repository

---

**Built with ❤️ using React, Node.js, Python, and Machine Learning**
