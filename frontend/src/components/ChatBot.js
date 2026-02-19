import React, { useState } from 'react';
import { MessageCircle, X, Send, Minimize2 } from 'lucide-react';
import { motion, AnimatePresence } from 'framer-motion';

const ChatBot = () => {
  const [isOpen, setIsOpen] = useState(false);
  const [messages, setMessages] = useState([
    {
      type: 'bot',
      text: 'Hello! 👋 Welcome to Smart Edge Automation. How can I help you today?',
      timestamp: new Date()
    }
  ]);
  const [inputText, setInputText] = useState('');

  const quickQuestions = [
    'What services do you offer?',
    'How much does it cost?',
    'How long does a project take?',
    'Do you provide support?'
  ];

  const getResponse = (userMessage) => {
    const message = userMessage.toLowerCase();
    
    if (message.includes('service') || message.includes('offer')) {
      return 'We offer comprehensive digital solutions including:\n\n• Website Development\n• Mobile App Development\n• AI Automation\n• CRM Solutions\n• UI/UX Design\n• Business Process Automation\n\nWould you like to know more about any specific service?';
    }
    
    if (message.includes('cost') || message.includes('price') || message.includes('pricing')) {
      return 'Our pricing varies based on project scope and requirements. We offer competitive rates and flexible payment options. Would you like to schedule a free consultation to discuss your project?';
    }
    
    if (message.includes('time') || message.includes('long') || message.includes('duration')) {
      return 'Project timelines vary depending on complexity:\n\n• Simple websites: 1-2 weeks\n• Web applications: 3-6 weeks\n• Enterprise solutions: 2-3 months\n\nWe always deliver on schedule! Contact us for a detailed timeline estimate.';
    }
    
    if (message.includes('support') || message.includes('maintenance')) {
      return 'Yes! We provide 24/7 support and maintenance for all our projects. Our team is always ready to help you with any issues or updates.';
    }
    
    if (message.includes('contact') || message.includes('phone') || message.includes('email')) {
      return '📞 Phone: +91 75595 09353\n📧 Email: info@smartedgeautomation.com\n📍 Location: India\n\nFeel free to reach out anytime!';
    }
    
    if (message.includes('ai') || message.includes('automation')) {
      return 'Our AI & Automation services include:\n\n• AI Chatbots\n• Process Automation\n• Machine Learning Models\n• Workflow Automation\n• Data Analysis\n\nWe help businesses save time and increase efficiency!';
    }
    
    if (message.includes('thank') || message.includes('thanks')) {
      return 'You\'re welcome! 😊 Is there anything else I can help you with?';
    }
    
    return 'Thank you for your message! For detailed information about this, please contact us at +91 75595 09353 or email info@smartedgeautomation.com. You can also click "Get Started" to schedule a free consultation!';
  };

  const handleSend = () => {
    if (!inputText.trim()) return;

    const userMessage = {
      type: 'user',
      text: inputText,
      timestamp: new Date()
    };

    setMessages([...messages, userMessage]);
    setInputText('');

    setTimeout(() => {
      const botResponse = {
        type: 'bot',
        text: getResponse(inputText),
        timestamp: new Date()
      };
      setMessages(prev => [...prev, botResponse]);
    }, 1000);
  };

  const handleQuickQuestion = (question) => {
    const userMessage = {
      type: 'user',
      text: question,
      timestamp: new Date()
    };

    setMessages([...messages, userMessage]);

    setTimeout(() => {
      const botResponse = {
        type: 'bot',
        text: getResponse(question),
        timestamp: new Date()
      };
      setMessages(prev => [...prev, botResponse]);
    }, 1000);
  };

  return (
    <>
      <AnimatePresence>
        {isOpen && (
          <motion.div
            initial={{ opacity: 0, y: 20, scale: 0.95 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: 20, scale: 0.95 }}
            transition={{ duration: 0.2 }}
            className="fixed bottom-24 right-6 w-96 h-[600px] bg-white rounded-2xl shadow-2xl flex flex-col z-50 overflow-hidden"
            data-testid="chatbot-window"
          >
            {/* Header */}
            <div className="bg-gradient-to-r from-blue-600 to-cyan-600 p-4 flex items-center justify-between">
              <div className="flex items-center space-x-3">
                <div className="w-10 h-10 bg-white rounded-full flex items-center justify-center">
                  <MessageCircle className="text-blue-600" size={24} />
                </div>
                <div>
                  <h3 className="text-white font-semibold">Smart Edge Bot</h3>
                  <p className="text-blue-100 text-xs">Online • Ready to help</p>
                </div>
              </div>
              <button
                onClick={() => setIsOpen(false)}
                className="text-white hover:bg-white/20 rounded-full p-1 transition-colors"
                data-testid="chatbot-close"
              >
                <X size={20} />
              </button>
            </div>

            {/* Messages */}
            <div className="flex-1 overflow-y-auto p-4 space-y-4 bg-gray-50">
              {messages.map((message, index) => (
                <div
                  key={index}
                  className={`flex ${message.type === 'user' ? 'justify-end' : 'justify-start'}`}
                >
                  <div
                    className={`max-w-[80%] rounded-2xl px-4 py-2 ${
                      message.type === 'user'
                        ? 'bg-gradient-to-r from-blue-600 to-cyan-600 text-white'
                        : 'bg-white text-gray-800 shadow-sm border border-gray-200'
                    }`}
                  >
                    <p className="text-sm whitespace-pre-line">{message.text}</p>
                  </div>
                </div>
              ))}
            </div>

            {/* Quick Questions */}
            {messages.length === 1 && (
              <div className="px-4 py-2 bg-gray-50 border-t border-gray-200">
                <p className="text-xs text-gray-600 mb-2">Quick questions:</p>
                <div className="flex flex-wrap gap-2">
                  {quickQuestions.map((question, index) => (
                    <button
                      key={index}
                      onClick={() => handleQuickQuestion(question)}
                      className="text-xs px-3 py-1.5 bg-white border border-blue-600 text-blue-600 rounded-full hover:bg-blue-50 transition-colors"
                    >
                      {question}
                    </button>
                  ))}
                </div>
              </div>
            )}

            {/* Input */}
            <div className="p-4 bg-white border-t border-gray-200">
              <div className="flex items-center space-x-2">
                <input
                  type="text"
                  value={inputText}
                  onChange={(e) => setInputText(e.target.value)}
                  onKeyPress={(e) => e.key === 'Enter' && handleSend()}
                  placeholder="Type your message..."
                  className="flex-1 px-4 py-2 border border-gray-300 rounded-full focus:outline-none focus:border-blue-600 text-sm"
                  data-testid="chatbot-input"
                />
                <button
                  onClick={handleSend}
                  className="bg-gradient-to-r from-blue-600 to-cyan-600 text-white rounded-full p-2 hover:shadow-lg transition-all"
                  data-testid="chatbot-send"
                >
                  <Send size={20} />
                </button>
              </div>
            </div>
          </motion.div>
        )}
      </AnimatePresence>

      {/* Floating Button */}
      <motion.button
        whileHover={{ scale: 1.1 }}
        whileTap={{ scale: 0.9 }}
        onClick={() => setIsOpen(!isOpen)}
        className="fixed bottom-6 right-6 w-16 h-16 bg-gradient-to-r from-blue-600 to-cyan-600 text-white rounded-full shadow-2xl flex items-center justify-center hover:shadow-blue-500/50 z-50"
        data-testid="chatbot-button"
      >
        {isOpen ? <Minimize2 size={28} /> : <MessageCircle size={28} />}
        {!isOpen && (
          <span className="absolute -top-1 -right-1 w-4 h-4 bg-red-500 rounded-full animate-pulse"></span>
        )}
      </motion.button>
    </>
  );
};

export default ChatBot;
