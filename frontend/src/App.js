import React, { useState, useEffect } from 'react';
import axios from 'axios';
import { Send, Heart, Brain, Sparkles, AlertCircle, Loader2, History, Moon, Sun, Zap, Smile, Frown, Angry, HeartHandshake, Eye, TrendingUp, BarChart3, Activity, Target, Award, Star } from 'lucide-react';
import './App.css';

const API_BASE_URL = process.env.REACT_APP_API_URL || 'http://localhost:3001/api';

function App() {
  const [text, setText] = useState('');
  const [result, setResult] = useState(null);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState('');
  const [history, setHistory] = useState([]);
  const [darkMode, setDarkMode] = useState(false);
  const [supportedEmotions, setSupportedEmotions] = useState([]);

  useEffect(() => {
    fetchSupportedEmotions();
    const savedHistory = localStorage.getItem('emosense-history');
    if (savedHistory) {
      setHistory(JSON.parse(savedHistory));
    }
    
    const savedDarkMode = localStorage.getItem('emosense-darkmode');
    if (savedDarkMode) {
      setDarkMode(JSON.parse(savedDarkMode));
    }
  }, []);

  useEffect(() => {
    localStorage.setItem('emosense-history', JSON.stringify(history));
  }, [history]);

  useEffect(() => {
    localStorage.setItem('emosense-darkmode', JSON.stringify(darkMode));
    if (darkMode) {
      document.body.classList.add('dark-mode');
    } else {
      document.body.classList.remove('dark-mode');
    }
  }, [darkMode]);

  const fetchSupportedEmotions = async () => {
    try {
      const response = await axios.get(`${API_BASE_URL}/emotions`);
      setSupportedEmotions(response.data.emotions || []);
    } catch (err) {
      console.error('Failed to fetch emotions:', err);
    }
  };

  const getEmotionData = (emotion) => {
    const emotionMap = {
      happiness: {
        color: 'from-yellow-400 via-orange-400 to-pink-400',
        bgColor: 'bg-gradient-to-br from-yellow-50 to-orange-50',
        borderColor: 'border-yellow-300',
        textColor: 'text-yellow-700',
        icon: Smile,
        bgLight: 'bg-yellow-100',
        textDark: 'text-yellow-800'
      },
      sadness: {
        color: 'from-blue-400 via-indigo-400 to-purple-400',
        bgColor: 'bg-gradient-to-br from-blue-50 to-indigo-50',
        borderColor: 'border-blue-300',
        textColor: 'text-blue-700',
        icon: Frown,
        bgLight: 'bg-blue-100',
        textDark: 'text-blue-800'
      },
      anger: {
        color: 'from-red-400 via-pink-400 to-rose-400',
        bgColor: 'bg-gradient-to-br from-red-50 to-pink-50',
        borderColor: 'border-red-300',
        textColor: 'text-red-700',
        icon: Angry,
        bgLight: 'bg-red-100',
        textDark: 'text-red-800'
      },
      love: {
        color: 'from-pink-400 via-rose-400 to-red-400',
        bgColor: 'bg-gradient-to-br from-pink-50 to-rose-50',
        borderColor: 'border-pink-300',
        textColor: 'text-pink-700',
        icon: HeartHandshake,
        bgLight: 'bg-pink-100',
        textDark: 'text-pink-800'
      },
      surprise: {
        color: 'from-purple-400 via-indigo-400 to-blue-400',
        bgColor: 'bg-gradient-to-br from-purple-50 to-indigo-50',
        borderColor: 'border-purple-300',
        textColor: 'text-purple-700',
        icon: Eye,
        bgLight: 'bg-purple-100',
        textDark: 'text-purple-800'
      }
    };
    return emotionMap[emotion] || emotionMap.happiness;
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    
    if (!text.trim()) {
      setError('Please enter some text to analyze');
      return;
    }

    setLoading(true);
    setError('');
    setResult(null);

    try {
      const response = await axios.post(`${API_BASE_URL}/predict`, {
        text: text.trim()
      });

      setResult(response.data);
      
      const newHistoryItem = {
        id: Date.now(),
        text: text.trim(),
        emotion: response.data.emotion,
        confidence: response.data.confidence,
        emoji: response.data.emoji,
        timestamp: response.data.timestamp
      };
      
      setHistory(prev => [newHistoryItem, ...prev.slice(0, 9)]);
      setText('');
      
    } catch (err) {
      console.error('Prediction error:', err);
      setError(err.response?.data?.message || 'Failed to analyze emotion. Please try again.');
    } finally {
      setLoading(false);
    }
  };

  const clearHistory = () => {
    setHistory([]);
    localStorage.removeItem('emosense-history');
  };

  return (
    <div className={`min-h-screen transition-all duration-700 ${darkMode ? 'dark' : ''}`}>
      {/* Animated Background */}
      <div className="fixed inset-0 overflow-hidden pointer-events-none">
        <div className={`absolute inset-0 ${darkMode ? 'bg-gradient-to-br from-slate-900 via-purple-900 to-slate-900' : 'bg-gradient-to-br from-violet-400 via-pink-300 to-indigo-400'} animate-gradient-shift`}>
          {/* Floating orbs */}
          <div className="absolute top-20 left-20 w-72 h-72 bg-purple-300 rounded-full mix-blend-multiply filter blur-xl opacity-30 animate-float"></div>
          <div className="absolute top-40 right-20 w-72 h-72 bg-yellow-300 rounded-full mix-blend-multiply filter blur-xl opacity-30 animate-float animation-delay-2000"></div>
          <div className="absolute bottom-20 left-1/2 w-72 h-72 bg-pink-300 rounded-full mix-blend-multiply filter blur-xl opacity-30 animate-float animation-delay-4000"></div>
        </div>
      </div>

      {/* Main Content */}
      <div className="relative z-10">
        <div className="container mx-auto px-4 py-8 max-w-7xl">
          {/* Premium Header */}
          <header className="text-center mb-16 animate-slide-up">
            <div className="flex justify-between items-center mb-10">
              <div className="flex items-center space-x-4">
                <div className="relative group">
                  <div className="absolute inset-0 bg-gradient-to-r from-purple-400 to-pink-400 rounded-2xl blur-lg opacity-75 group-hover:opacity-100 transition-opacity"></div>
                  <div className="relative bg-white/20 dark:bg-black/30 backdrop-blur-xl rounded-2xl p-4 border border-white/30 dark:border-white/10">
                    <Brain className="w-10 h-10 text-white" />
                  </div>
                </div>
                <div className="text-left">
                  <h1 className="text-5xl font-bold text-white drop-shadow-2xl tracking-tight">
                    Emo<span className="gradient-text">Sense</span>
                  </h1>
                  <p className="text-white/90 text-lg font-medium mt-1">Advanced AI Emotion Intelligence</p>
                </div>
              </div>
              
              <div className="flex items-center space-x-3">
                {/* Stats Badge */}
                <div className="bg-white/20 dark:bg-black/30 backdrop-blur-xl rounded-2xl px-4 py-2 border border-white/30 dark:border-white/10">
                  <div className="flex items-center space-x-2">
                    <Activity className="w-4 h-4 text-green-400" />
                    <span className="text-white text-sm font-medium">Live</span>
                  </div>
                </div>
                
                {/* Theme Toggle */}
                <button
                  onClick={() => setDarkMode(!darkMode)}
                  className="relative group bg-white/20 dark:bg-black/30 backdrop-blur-xl rounded-2xl p-4 border border-white/30 dark:border-white/10 hover:bg-white/30 dark:hover:bg-black/40 transition-all duration-300"
                >
                  <div className="absolute inset-0 bg-gradient-to-r from-purple-400 to-pink-400 rounded-2xl opacity-0 group-hover:opacity-20 transition-opacity"></div>
                  <div className="relative">
                    {darkMode ? (
                      <Sun className="w-6 h-6 text-yellow-300 group-hover:rotate-180 transition-transform duration-500" />
                    ) : (
                      <Moon className="w-6 h-6 text-white group-hover:rotate-12 transition-transform duration-300" />
                    )}
                  </div>
                </button>
              </div>
            </div>
            
            <div className="max-w-3xl mx-auto">
              <p className="text-white text-xl font-light drop-shadow-lg leading-relaxed">
                Transform your words into emotional insights with state-of-the-art AI technology
              </p>
              
              {/* Feature Pills */}
              <div className="flex justify-center space-x-4 mt-6">
                <div className="bg-white/20 dark:bg-black/30 backdrop-blur-xl rounded-full px-4 py-2 border border-white/30 dark:border-white/10">
                  <span className="text-white text-sm font-medium flex items-center space-x-2">
                    <Zap className="w-4 h-4" />
                    <span>Instant Analysis</span>
                  </span>
                </div>
                <div className="bg-white/20 dark:bg-black/30 backdrop-blur-xl rounded-full px-4 py-2 border border-white/30 dark:border-white/10">
                  <span className="text-white text-sm font-medium flex items-center space-x-2">
                    <Target className="w-4 h-4" />
                    <span>95% Accuracy</span>
                  </span>
                </div>
                <div className="bg-white/20 dark:bg-black/30 backdrop-blur-xl rounded-full px-4 py-2 border border-white/30 dark:border-white/10">
                  <span className="text-white text-sm font-medium flex items-center space-x-2">
                    <Award className="w-4 h-4" />
                    <span>Premium Quality</span>
                  </span>
                </div>
              </div>
            </div>
          </header>

          {/* Main Content Grid */}
          <main className="grid lg:grid-cols-3 gap-8">
            {/* Input Section - Takes 2 columns */}
            <div className="lg:col-span-2 space-y-8">
              {/* Premium Input Card */}
              <div className="bg-white/95 dark:bg-black/40 backdrop-blur-2xl rounded-3xl shadow-2xl p-8 border border-white/30 dark:border-white/10 hover:shadow-3xl transition-all duration-500 group">
                <div className="flex items-center justify-between mb-6">
                  <div className="flex items-center space-x-3">
                    <div className="p-3 bg-gradient-to-r from-purple-500 to-pink-500 rounded-2xl">
                      <Brain className="w-6 h-6 text-white" />
                    </div>
                    <div>
                      <h2 className="text-2xl font-bold text-gray-800 dark:text-white">Emotion Analysis</h2>
                      <p className="text-gray-600 dark:text-gray-300 text-sm">Share your thoughts for AI-powered insights</p>
                    </div>
                  </div>
                  
                  {/* Character count indicator */}
                  <div className="flex items-center space-x-2">
                    <div className={`w-2 h-2 rounded-full ${text.length > 0 ? 'bg-green-500 animate-pulse' : 'bg-gray-300'}`}></div>
                    <span className="text-sm text-gray-500 dark:text-gray-400">
                      {text.length}/1000
                    </span>
                  </div>
                </div>

                <form onSubmit={handleSubmit} className="space-y-6">
                  <div className="relative">
                    <textarea
                      value={text}
                      onChange={(e) => setText(e.target.value)}
                      placeholder="Express yourself freely... How are you feeling right now? What emotions are flowing through your mind?"
                      className="w-full px-6 py-5 border-2 border-gray-200 dark:border-gray-600 rounded-2xl focus:ring-4 focus:ring-purple-300 dark:focus:ring-purple-600 focus:border-transparent resize-none h-48 bg-white dark:bg-gray-800 text-gray-900 dark:text-white text-lg placeholder-gray-400 dark:placeholder-gray-500 transition-all duration-300 shadow-inner"
                      maxLength={1000}
                    />
                    
                    {/* Floating indicator */}
                    {text.length > 0 && (
                      <div className="absolute top-4 right-4">
                        <div className="bg-gradient-to-r from-purple-500 to-pink-500 text-white text-xs px-3 py-1 rounded-full animate-fadeIn">
                          Ready to analyze
                        </div>
                      </div>
                    )}
                  </div>
                  
                  {/* Enhanced Button */}
                  <div className="relative group">
                    <div className="absolute inset-0 bg-gradient-to-r from-purple-600 to-pink-600 rounded-2xl blur-lg opacity-50 group-hover:opacity-75 transition-opacity"></div>
                    <button
                      type="submit"
                      disabled={loading || !text.trim()}
                      className="relative w-full bg-gradient-to-r from-purple-500 to-pink-500 hover:from-purple-600 hover:to-pink-600 text-white font-bold py-4 px-8 rounded-2xl transition-all duration-300 disabled:opacity-50 disabled:cursor-not-allowed flex items-center justify-center space-x-3 text-lg shadow-xl hover:shadow-2xl transform hover:scale-[1.02] disabled:transform-none border border-white/20"
                    >
                      {loading ? (
                        <>
                          <div className="relative">
                            <Loader2 className="w-6 h-6 animate-spin" />
                            <div className="absolute inset-0 bg-white/20 rounded-full animate-ping"></div>
                          </div>
                          <span>Analyzing emotions...</span>
                        </>
                      ) : (
                        <>
                          <Zap className="w-6 h-6" />
                          <span>Detect Emotion</span>
                          <Star className="w-5 h-5 opacity-70" />
                        </>
                      )}
                    </button>
                  </div>
                </form>

                {/* Enhanced Error Display */}
                {error && (
                  <div className="mt-6 p-4 bg-gradient-to-r from-red-50 to-pink-50 dark:from-red-900/20 dark:to-pink-900/20 border-2 border-red-200 dark:border-red-800 rounded-2xl flex items-start space-x-3 animate-slide-up">
                    <div className="p-2 bg-red-100 dark:bg-red-800 rounded-xl">
                      <AlertCircle className="w-5 h-5 text-red-600 dark:text-red-400" />
                    </div>
                    <p className="text-red-700 dark:text-red-300 font-medium">{error}</p>
                  </div>
                )}
              </div>

              {/* Result Display */}
              {result && (
                <div className="bg-white/95 dark:bg-black/40 backdrop-blur-2xl rounded-3xl shadow-2xl p-8 border border-white/30 dark:border-white/10 hover:shadow-3xl transition-all duration-500 animate-fadeIn group">
                  <div className="text-center">
                    {/* Enhanced Emoji Display */}
                    <div className="relative inline-block mb-8">
                      <div className={`absolute inset-0 bg-gradient-to-r ${getEmotionData(result.emotion).color} rounded-3xl blur-xl opacity-50 animate-pulse`}></div>
                      <div className={`relative p-10 rounded-3xl bg-gradient-to-r ${getEmotionData(result.emotion).color} shadow-2xl transform hover:scale-105 transition-all duration-300 border-2 border-white/30`}>
                        <span className="text-9xl drop-shadow-2xl filter brightness-110">{result.emoji}</span>
                      </div>
                    </div>
                    
                    {/* Emotion Title */}
                    <h2 className={`text-5xl font-bold mb-4 ${getEmotionData(result.emotion).textColor} tracking-tight`}>
                      {result.emotion.charAt(0).toUpperCase() + result.emotion.slice(1)}
                    </h2>
                    
                    {/* Confidence Score */}
                    <div className="flex items-center justify-center space-x-4 mb-8">
                      <div className="flex items-center space-x-2">
                        <Sparkles className="w-6 h-6 text-yellow-500 animate-pulse" />
                        <div className="text-3xl font-bold text-gray-800 dark:text-white">
                          {Math.round(result.confidence * 100)}%
                        </div>
                        <Sparkles className="w-6 h-6 text-yellow-500 animate-pulse" />
                      </div>
                      <span className="text-gray-600 dark:text-gray-300 text-lg">Confidence</span>
                    </div>
                    
                    {/* Confidence Bar */}
                    <div className="mb-8">
                      <div className="w-full bg-gray-200 dark:bg-gray-700 rounded-full h-4 overflow-hidden">
                        <div 
                          className={`h-full bg-gradient-to-r ${getEmotionData(result.emotion).color} transition-all duration-1000 ease-out rounded-full relative overflow-hidden`}
                          style={{ width: `${result.confidence * 100}%` }}
                        >
                          <div className="absolute inset-0 bg-white/20 animate-shimmer"></div>
                        </div>
                      </div>
                    </div>
                    
                    {/* Text Display */}
                    <div className={`${getEmotionData(result.emotion).bgColor} rounded-2xl p-6 border-2 ${getEmotionData(result.emotion).borderColor} backdrop-blur-sm`}>
                      <p className="text-xl text-gray-700 dark:text-gray-300 italic font-medium leading-relaxed">
                        "{result.input_text}"
                      </p>
                    </div>
                    
                    {/* Action Buttons */}
                    <div className="flex justify-center space-x-4 mt-6">
                      <button className="px-6 py-3 bg-white/20 dark:bg-black/30 backdrop-blur-xl rounded-xl border border-white/30 dark:border-white/10 hover:bg-white/30 dark:hover:bg-black/40 transition-all duration-300 text-gray-700 dark:text-white font-medium">
                        Share Result
                      </button>
                      <button className="px-6 py-3 bg-gradient-to-r from-purple-500 to-pink-500 text-white rounded-xl hover:from-purple-600 hover:to-pink-600 transition-all duration-300 font-medium">
                        Analyze Another
                      </button>
                    </div>
                  </div>
                </div>
              )}
            </div>

            {/* Sidebar - Stats and History */}
            <div className="space-y-8">
              {/* Stats Card */}
              <div className="bg-white/95 dark:bg-black/40 backdrop-blur-2xl rounded-3xl shadow-2xl p-6 border border-white/30 dark:border-white/10">
                <div className="flex items-center justify-between mb-6">
                  <h3 className="text-xl font-bold text-gray-800 dark:text-white">Analytics</h3>
                  <BarChart3 className="w-6 h-6 text-purple-500" />
                </div>
                
                <div className="space-y-4">
                  <div className="flex justify-between items-center">
                    <span className="text-gray-600 dark:text-gray-300">Total Analyses</span>
                    <span className="text-2xl font-bold text-purple-600 dark:text-purple-400">{history.length}</span>
                  </div>
                  <div className="flex justify-between items-center">
                    <span className="text-gray-600 dark:text-gray-300">Avg Confidence</span>
                    <span className="text-2xl font-bold text-green-600 dark:text-green-400">
                      {history.length > 0 ? Math.round(history.reduce((acc, item) => acc + item.confidence, 0) / history.length * 100) : 0}%
                    </span>
                  </div>
                  <div className="flex justify-between items-center">
                    <span className="text-gray-600 dark:text-gray-300">Top Emotion</span>
                    <span className="text-lg font-bold text-pink-600 dark:text-pink-400">
                      {history.length > 0 ? 
                        Object.entries(
                          history.reduce((acc, item) => {
                            acc[item.emotion] = (acc[item.emotion] || 0) + 1;
                            return acc;
                          }, {})
                        ).sort((a, b) => b[1] - a[1])[0]?.[0] || 'N/A' 
                        : 'N/A'
                      }
                    </span>
                  </div>
                </div>
              </div>

              {/* History Section */}
              {history.length > 0 && (
                <div className="bg-white/95 dark:bg-black/40 backdrop-blur-2xl rounded-3xl shadow-2xl p-6 border border-white/30 dark:border-white/10">
                  <div className="flex justify-between items-center mb-6">
                    <div className="flex items-center space-x-2">
                      <History className="w-5 h-5 text-purple-500" />
                      <h3 className="text-xl font-bold text-gray-800 dark:text-white">Recent</h3>
                    </div>
                    <button
                      onClick={clearHistory}
                      className="text-sm text-red-500 hover:text-red-700 dark:text-red-400 dark:hover:text-red-300 transition-colors font-medium"
                    >
                      Clear
                    </button>
                  </div>
                  
                  <div className="space-y-3 max-h-96 overflow-y-auto custom-scrollbar">
                    {history.map((item, index) => {
                      const emotionData = getEmotionData(item.emotion);
                      return (
                        <div
                          key={item.id}
                          className={`${emotionData.bgColor} rounded-2xl p-4 border ${emotionData.borderColor} hover:shadow-lg transition-all duration-300 transform hover:scale-[1.02] ${index === 0 ? 'ring-2 ring-purple-400 ring-opacity-50' : ''}`}
                        >
                          <div className="flex items-center justify-between mb-2">
                            <div className="flex items-center space-x-2">
                              <span className="text-2xl">{item.emoji}</span>
                              <span className={`font-bold text-sm ${emotionData.textDark}`}>
                                {item.emotion.charAt(0).toUpperCase() + item.emotion.slice(1)}
                              </span>
                            </div>
                            <span className={`text-xs font-bold ${emotionData.textDark}`}>
                              {Math.round(item.confidence * 100)}%
                            </span>
                          </div>
                          <p className="text-gray-700 dark:text-gray-300 text-sm line-clamp-2">
                            "{item.text}"
                          </p>
                        </div>
                      );
                    })}
                  </div>
                </div>
              )}
            </div>
          </main>

          {/* Premium Footer */}
          <footer className="mt-20 text-center">
            <div className="bg-white/20 dark:bg-black/30 backdrop-blur-2xl rounded-3xl p-8 inline-block border border-white/30 dark:border-white/10">
              <div className="flex items-center space-x-6 text-white">
                <div className="flex items-center space-x-2">
                  <Heart className="w-5 h-5 text-pink-300 animate-pulse" />
                  <span className="font-medium">Powered by Advanced AI</span>
                </div>
                <div className="w-px h-6 bg-white/30"></div>
                <div className="flex items-center space-x-2">
                  <Zap className="w-5 h-5 text-yellow-300" />
                  <span className="font-medium">Built with React & Python</span>
                </div>
                <div className="w-px h-6 bg-white/30"></div>
                <div className="flex items-center space-x-2">
                  <TrendingUp className="w-5 h-5 text-green-300" />
                  <span className="font-medium">Enterprise Grade</span>
                </div>
              </div>
            </div>
          </footer>
        </div>
      </div>
    </div>
  );
}

export default App;
