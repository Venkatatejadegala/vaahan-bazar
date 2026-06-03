import React, { useState, useEffect, useRef } from 'react';
import { 
  MessageCircle, 
  X, 
  Send, 
  Bot, 
  User, 
  Loader2, 
  Star,
  ThumbsUp,
  ThumbsDown,
  Download,
  RefreshCw,
  Settings,
  Car,
  Wrench,
  CreditCard,
  MapPin,
  Phone
} from 'lucide-react';
import toast from 'react-hot-toast';

const EnhancedChatbot = ({ apiKey }) => {
  const [isOpen, setIsOpen] = useState(false);
  const [messages, setMessages] = useState([
    { 
      id: 1,
      sender: 'bot', 
      text: 'Hi! 👋 I\'m your Vahan Bazar assistant.\n\nI can help with:\n• 🏍️ Bike recommendations\n• 💰 EMI calculations\n• 🔧 Maintenance tips\n• 🏪 Showroom locations\n• 📞 Dealer contacts\n\nWhat do you need?',
      timestamp: new Date(),
      type: 'welcome'
    }
  ]);
  const [input, setInput] = useState('');
  const [loading, setLoading] = useState(false);
  const [isTyping, setIsTyping] = useState(false);
  const [chatHistory, setChatHistory] = useState([]);
  const messagesEndRef = useRef(null);
  const inputRef = useRef(null);

  const scrollToBottom = () => {
    messagesEndRef.current?.scrollIntoView({ behavior: 'smooth' });
  };

  useEffect(() => {
    scrollToBottom();
  }, [messages]);

  const quickActions = [
    { icon: Car, label: 'Bike Recommendations', query: 'I need bike recommendations for daily commuting under 1 lakh' },
    { icon: CreditCard, label: 'EMI Calculator', query: 'Help me calculate EMI for a bike costing 80,000 rupees' },
    { icon: Wrench, label: 'Maintenance Tips', query: 'What are the essential maintenance tips for motorcycles?' },
    { icon: MapPin, label: 'Find Showrooms', query: 'Show me showrooms near me for Honda bikes' },
    { icon: Phone, label: 'Dealer Contact', query: 'I need contact details for Yamaha dealers' },
  ];

  const sendMessage = async (messageText = null) => {
    const messageToSend = messageText || input.trim();
    if (!messageToSend) return;

    const userMessage = {
      id: Date.now(),
      sender: 'user',
      text: messageToSend,
      timestamp: new Date()
    };

    setMessages(prev => [...prev, userMessage]);
    setInput('');
    setLoading(true);
    setIsTyping(true);

    try {
      // Try different models in order of preference - using available models from API
      const models = ['gemini-2.0-flash-001', 'gemini-2.0-flash', 'gemini-2.5-flash', 'gemini-2.0-flash-lite-001'];
      let response = null;
      let lastError = null;

      for (const model of models) {
        try {
          console.log(`Trying model: ${model}`);
          response = await fetch(`https://generativelanguage.googleapis.com/v1beta/models/${model}:generateContent?key=${apiKey}`, {
            method: 'POST',
            headers: { 'Content-Type': 'application/json' },
            body: JSON.stringify({
              contents: [{
                parts: [{
                  text: `You are a helpful assistant for Vahan Bazar, a two-wheeler marketplace in India. 

IMPORTANT: Keep your responses SHORT, CRISP, and CLEAN. Use bullet points, short sentences, and avoid long paragraphs.

Guidelines:
- Max 2-3 sentences per point
- Use bullet points (•) for lists
- Be direct and to the point
- Include specific prices, numbers, and facts
- Focus on Indian two-wheeler market
- Use emojis sparingly for key points only

Help with: bike recommendations, EMI calculations, maintenance tips, showroom locations, dealer contacts.

User question: ${messageToSend}`
                }]
              }],
              generationConfig: {
                temperature: 0.7,
                maxOutputTokens: 300,
                topP: 0.8,
                topK: 40,
              }
            })
          });

          if (response.ok) {
            console.log(`Successfully connected to model: ${model}`);
            break;
          } else {
            const errorText = await response.text();
            console.error(`Model ${model} failed with status ${response.status}:`, errorText);
            lastError = new Error(`Model ${model} failed: ${response.status} - ${errorText}`);
          }
        } catch (error) {
          lastError = error;
          console.log(`Model ${model} error:`, error.message);
        }
      }

      if (!response || !response.ok) {
        throw lastError || new Error('All models failed');
      }

      const data = await response.json();
      console.log('Gemini API Response:', data);
      
      const botReply = data?.candidates?.[0]?.content?.parts?.[0]?.text || 'I apologize, but I couldn\'t process your request at the moment. Please try again.';
      
      // Simulate typing delay
      setTimeout(() => {
        const botMessage = {
          id: Date.now() + 1,
          sender: 'bot',
          text: botReply,
          timestamp: new Date()
        };
        setMessages(prev => [...prev, botMessage]);
        setLoading(false);
        setIsTyping(false);
      }, 1500);

    } catch (err) {
      console.error('Chatbot error:', err);
      const errorMessage = {
        id: Date.now() + 1,
        sender: 'bot',
        text: `I'm experiencing technical difficulties. Error: ${err.message}. Please try again in a moment, or contact our support team.`,
        timestamp: new Date(),
        type: 'error'
      };
      setMessages(prev => [...prev, errorMessage]);
      setLoading(false);
      setIsTyping(false);
      toast.error(`Failed to connect to AI assistant: ${err.message}`);
    }
  };

  const handleQuickAction = (query) => {
    sendMessage(query);
  };

  const handleKeyPress = (e) => {
    if (e.key === 'Enter' && !e.shiftKey) {
      e.preventDefault();
      sendMessage();
    }
  };

  const clearChat = () => {
    setMessages([{
      id: 1,
      sender: 'bot', 
      text: 'Hi! 👋 I\'m your Vahan Bazar assistant.\n\nI can help with:\n• 🏍️ Bike recommendations\n• 💰 EMI calculations\n• 🔧 Maintenance tips\n• 🏪 Showroom locations\n• 📞 Dealer contacts\n\nWhat do you need?',
      timestamp: new Date(),
      type: 'welcome'
    }]);
    toast.success('Chat cleared');
  };

  const downloadChat = () => {
    const chatText = messages.map(msg => 
      `${msg.sender === 'user' ? 'You' : 'Assistant'}: ${msg.text}\n${msg.timestamp.toLocaleString()}\n`
    ).join('\n---\n\n');

    const blob = new Blob([chatText], { type: 'text/plain' });
    const url = window.URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = `vahan-bazar-chat-${new Date().toISOString().split('T')[0]}.txt`;
    document.body.appendChild(a);
    a.click();
    document.body.removeChild(a);
    window.URL.revokeObjectURL(url);
    toast.success('Chat downloaded successfully!');
  };

  const formatMessage = (text) => {
    // Simple formatting for better readability
    return text.split('\n').map((line, index) => (
      <span key={index}>
        {line}
        {index < text.split('\n').length - 1 && <br />}
      </span>
    ));
  };

  if (!isOpen) {
    return (
      <div className="fixed bottom-6 right-6 z-50">
        <button
          onClick={() => setIsOpen(true)}
          className="bg-blue-600 hover:bg-blue-700 text-white p-4 rounded-full shadow-lg transition-all duration-300 hover:scale-110 flex items-center justify-center group"
        >
          <MessageCircle className="h-6 w-6" />
          <span className="absolute right-16 bg-red-500 text-white text-xs px-2 py-1 rounded-full opacity-0 group-hover:opacity-100 transition-opacity">
            AI Assistant
          </span>
        </button>
      </div>
    );
  }

  return (
    <div className="fixed bottom-6 right-6 z-50 w-96 h-[600px] bg-white rounded-lg shadow-2xl border border-gray-200 flex flex-col">
      {/* Header */}
      <div className="bg-gradient-to-r from-blue-600 to-purple-600 text-white p-4 rounded-t-lg flex items-center justify-between">
        <div className="flex items-center space-x-2">
          <Bot className="h-5 w-5" />
          <div>
            <h3 className="font-semibold">Vahan Bazar AI</h3>
            <p className="text-xs opacity-90">Your bike assistant</p>
          </div>
        </div>
        <div className="flex items-center space-x-2">
          <button
            onClick={downloadChat}
            className="p-1 hover:bg-white hover:bg-opacity-20 rounded"
            title="Download chat"
          >
            <Download className="h-4 w-4" />
          </button>
          <button
            onClick={clearChat}
            className="p-1 hover:bg-white hover:bg-opacity-20 rounded"
            title="Clear chat"
          >
            <RefreshCw className="h-4 w-4" />
          </button>
          <button
            onClick={() => setIsOpen(false)}
            className="p-1 hover:bg-white hover:bg-opacity-20 rounded"
          >
            <X className="h-4 w-4" />
          </button>
        </div>
      </div>

      {/* Messages */}
      <div className="flex-1 overflow-y-auto p-4 space-y-4">
        {messages.map((message) => (
          <div
            key={message.id}
            className={`flex ${message.sender === 'user' ? 'justify-end' : 'justify-start'}`}
          >
            <div
              className={`max-w-[80%] rounded-lg px-4 py-2 ${
                message.sender === 'user'
                  ? 'bg-blue-600 text-white'
                  : 'bg-gray-100 text-gray-900'
              }`}
            >
              <div className="flex items-start space-x-2">
                {message.sender === 'bot' && (
                  <Bot className="h-4 w-4 mt-0.5 text-blue-600" />
                )}
                {message.sender === 'user' && (
                  <User className="h-4 w-4 mt-0.5" />
                )}
                <div className="flex-1">
                  <div className="text-sm">
                    {formatMessage(message.text)}
                  </div>
                  <div className={`text-xs mt-1 ${
                    message.sender === 'user' ? 'text-blue-100' : 'text-gray-500'
                  }`}>
                    {message.timestamp.toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })}
                  </div>
                </div>
              </div>
            </div>
          </div>
        ))}

        {/* Typing indicator */}
        {isTyping && (
          <div className="flex justify-start">
            <div className="bg-gray-100 rounded-lg px-4 py-2 flex items-center space-x-2">
              <Bot className="h-4 w-4 text-blue-600" />
              <div className="flex space-x-1">
                <div className="w-2 h-2 bg-gray-400 rounded-full animate-bounce"></div>
                <div className="w-2 h-2 bg-gray-400 rounded-full animate-bounce" style={{ animationDelay: '0.1s' }}></div>
                <div className="w-2 h-2 bg-gray-400 rounded-full animate-bounce" style={{ animationDelay: '0.2s' }}></div>
              </div>
            </div>
          </div>
        )}

        {/* Quick Actions */}
        {messages.length === 1 && (
          <div className="space-y-2">
            <p className="text-xs text-gray-500 text-center">Quick actions:</p>
            <div className="grid grid-cols-1 gap-2">
              {quickActions.map((action, index) => (
                <button
                  key={index}
                  onClick={() => handleQuickAction(action.query)}
                  className="flex items-center space-x-2 p-2 bg-blue-50 hover:bg-blue-100 rounded-lg text-sm text-blue-700 transition-colors"
                >
                  <action.icon className="h-4 w-4" />
                  <span>{action.label}</span>
                </button>
              ))}
            </div>
          </div>
        )}

        <div ref={messagesEndRef} />
      </div>

      {/* Input */}
      <div className="p-4 border-t border-gray-200">
        <div className="flex space-x-2">
          <input
            ref={inputRef}
            type="text"
            value={input}
            onChange={(e) => setInput(e.target.value)}
            onKeyPress={handleKeyPress}
            placeholder="Ask about bikes, EMI, maintenance..."
            className="flex-1 px-3 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent text-sm"
            disabled={loading}
          />
          <button
            onClick={() => sendMessage()}
            disabled={loading || !input.trim()}
            className="bg-blue-600 hover:bg-blue-700 disabled:bg-gray-300 text-white p-2 rounded-lg transition-colors"
          >
            {loading ? (
              <Loader2 className="h-4 w-4 animate-spin" />
            ) : (
              <Send className="h-4 w-4" />
            )}
          </button>
        </div>
      </div>
    </div>
  );
};

export default EnhancedChatbot;
