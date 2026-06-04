import React, { useState, useEffect, useRef } from 'react';
import { MessageSquare, X, Send, Bot, User, Sparkles } from 'lucide-react';
import { motion, AnimatePresence } from 'framer-motion';

interface Message {
  id: string;
  sender: 'bot' | 'user';
  text: string;
  timestamp: Date;
}

const QUICK_QUESTIONS = [
  'Tell me about your Agri Chatbot RAG project',
  'What are your core skills?',
  'What did you do during your internships?',
  'Are you open for full-time roles or internships?',
];

export const AIChatbot: React.FC = () => {
  const [isOpen, setIsOpen] = useState(false);
  const [messages, setMessages] = useState<Message[]>([]);
  const [inputValue, setInputValue] = useState('');
  const [isTyping, setIsTyping] = useState(false);
  const messagesEndRef = useRef<HTMLDivElement>(null);

  // Initialize with greeting
  useEffect(() => {
    setMessages([
      {
        id: '1',
        sender: 'bot',
        text: "Hi, I'm Kaviyadharshini's AI Assistant! 🤖\nI can answer questions about her research in Applied AI, machine learning projects, or professional internship experience. Ask me anything or select a shortcut below!",
        timestamp: new Date(),
      },
    ]);
  }, []);

  // Auto scroll to bottom
  useEffect(() => {
    messagesEndRef.current?.scrollIntoView({ behavior: 'smooth' });
  }, [messages, isTyping]);

  const handleSendMessage = (text: string) => {
    if (!text.trim()) return;

    // Add user message
    const userMsg: Message = {
      id: Date.now().toString(),
      sender: 'user',
      text,
      timestamp: new Date(),
    };
    setMessages((prev) => [...prev, userMsg]);
    setInputValue('');
    setIsTyping(true);

    // Simulate AI response delay
    setTimeout(() => {
      const responseText = generateBotResponse(text);
      const botMsg: Message = {
        id: (Date.now() + 1).toString(),
        sender: 'bot',
        text: responseText,
        timestamp: new Date(),
      };
      setMessages((prev) => [...prev, botMsg]);
      setIsTyping(false);
    }, 1000);
  };

  const generateBotResponse = (query: string): string => {
    const q = query.toLowerCase();

    // Check keywords
    if (q.includes('pothole') || q.includes('yolo') || q.includes('detection')) {
      return "The Pothole Detection System is a high-performance computer vision application that detects road cracks and pothole damages in real-time. It uses YOLOv8 on FastAPI for frame-by-frame processing (reaching 30+ FPS) and displays findings on a React frontend dashboard. The system also tracks record histories using a Spring Boot backend.";
    }
    if (q.includes('agri') || q.includes('chatbot') || q.includes('rag') || q.includes('faiss')) {
      return "The Agri Chatbot is a custom RAG (Retrieval-Augmented Generation) application designed to assist farmers. Built using Python, Streamlit, LangChain, and FAISS, it ingests agricultural texts and retrieves precise semantic chunks as prompt context, which significantly limits LLM hallucination and delivers fast, reliable agricultural consultation.";
    }
    if (q.includes('organizer') || q.includes('agent') || q.includes('mcp') || q.includes('file')) {
      return "The AI File Organizer Agent is an autonomous command-line tool built using Python and the Model Context Protocol (MCP). It allows Claude/LLMs to inspect, classify, and organize local directories by reading file patterns, predicting correct tags, and sorting them safely into designated target folders using JSON Schema validation.";
    }
    if (q.includes('skill') || q.includes('stack') || q.includes('technology') || q.includes('tool')) {
      return "Kaviyadharshini's technical stack is grouped into:\n\n• AI/LLMs: LangChain, RAG Systems, FAISS, Prompt/Context Engineering\n• Data Science: Python, Pandas, NumPy, Scikit-learn, EDA, Data Visualization\n• Core Software: Java, Python, C, PostgreSQL, MySQL, Git/GitHub\n• AI Automation: Claude API, n8n, Model Context Protocol (MCP)";
    }
    if (q.includes('intern') || q.includes('experience') || q.includes('adventure') || q.includes('boot')) {
      return "She has completed two Data Science internships:\n\n1. Adventure Technologies: Conducted large-scale EDA, feature engineering, and trained predictive models in Scikit-Learn. Also built business intelligence dashboards.\n2. Internboot: Cleaned complex datasets, optimized classification/regression metrics, and wrote reproducible data scripting pipelines.";
    }
    if (q.includes('role') || q.includes('job') || q.includes('available') || q.includes('hire') || q.includes('internship') || q.includes('full-time')) {
      return "Yes! Kaviyadharshini M is actively looking for internships and entry-level positions in Applied AI Engineering, Machine Learning, Data Science, and Software Development. She is ready to join and build systems. You can reach out directly via the Contact section below!";
    }
    if (q.includes('contact') || q.includes('email') || q.includes('linkedin') || q.includes('reach')) {
      return "You can contact Kaviyadharshini M. directly via the email form in the Contact section, or connect through:\n\n• Email: kaviyadharshini.m@email.com\n• LinkedIn: linkedin.com/in/kaviyadharshini-m\n• GitHub: github.com/kaviyadharshini-m";
    }
    if (q.includes('resume') || q.includes('cv') || q.includes('download')) {
      return "You can download her complete Resume using the 'Resume' download button located in the top navigation header, or in the Contact section at the bottom of the page!";
    }
    if (q.includes('hello') || q.includes('hi') || q.includes('hey')) {
      return "Hello! How can I help you today? Ask me about Kaviyadharshini's projects, technical skills, or internship history.";
    }

    // Default response
    return "I appreciate your question! I'm a specialized assistant trained on Kaviyadharshini's portfolio. Try asking about her 'Agri Chatbot', 'internships', 'technical skills', or 'availability for roles'.";
  };

  return (
    <div className="fixed bottom-6 right-6 z-50 font-sans">
      {/* Floating Chat Toggle Button */}
      <motion.button
        id="chat-toggle-btn"
        onClick={() => setIsOpen(!isOpen)}
        className="flex items-center justify-center w-14 h-14 rounded-full bg-gradient-to-br from-navy-800 to-navy-950 dark:from-accent-teal dark:to-accent-tealHover text-white dark:text-navy-950 shadow-2xl hover:scale-105 active:scale-95 transition-transform relative z-50 focus:outline-none"
        whileHover={{ rotate: 5 }}
      >
        {isOpen ? <X className="w-6 h-6" /> : <MessageSquare className="w-6 h-6 animate-pulse" />}
        <span className="absolute top-0 right-0 w-3 h-3 bg-emerald-500 rounded-full border-2 border-white dark:border-darkBg-primary"></span>
      </motion.button>

      {/* Chat Window Panel */}
      <AnimatePresence>
        {isOpen && (
          <motion.div
            initial={{ opacity: 0, scale: 0.9, y: 30 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            exit={{ opacity: 0, scale: 0.9, y: 30 }}
            transition={{ duration: 0.25 }}
            className="absolute bottom-20 right-0 w-[90vw] sm:w-[400px] h-[520px] rounded-2xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-darkBg-secondary shadow-2xl overflow-hidden glass flex flex-col z-40"
          >
            {/* Header */}
            <div className="px-5 py-4 bg-gradient-to-r from-navy-850 to-navy-950 dark:from-darkBg-tertiary dark:to-darkBg-primary border-b border-slate-200/40 dark:border-slate-800/40 flex items-center justify-between text-white">
              <div className="flex items-center space-x-2.5">
                <div className="p-1.5 rounded-lg bg-accent-teal/10 text-accent-teal border border-accent-teal/10">
                  <Bot className="w-4 h-4" />
                </div>
                <div className="text-left">
                  <h4 className="text-sm font-bold flex items-center">
                    Kaviyadharshini's AI Assistant
                    <Sparkles className="w-3 h-3 text-accent-teal ml-1" />
                  </h4>
                  <div className="flex items-center space-x-1 mt-0.5">
                    <span className="w-1.5 h-1.5 rounded-full bg-emerald-450 animate-ping"></span>
                    <span className="w-1.5 h-1.5 rounded-full bg-emerald-500"></span>
                    <span className="text-[10px] text-slate-400 font-mono">Simulated RAG Mode</span>
                  </div>
                </div>
              </div>
              <button
                onClick={() => setIsOpen(false)}
                className="p-1 rounded-md text-slate-400 hover:text-white hover:bg-slate-800/40 transition-colors"
              >
                <X className="w-4 h-4" />
              </button>
            </div>

            {/* Scrollable messages thread */}
            <div className="flex-1 overflow-y-auto p-4 space-y-4">
              {messages.map((msg) => {
                const isBot = msg.sender === 'bot';
                return (
                  <div
                    key={msg.id}
                    className={`flex items-start space-x-2.5 ${isBot ? '' : 'flex-row-reverse space-x-reverse'}`}
                  >
                    <div
                      className={`p-1.5 rounded-lg shrink-0 border ${
                        isBot
                          ? 'bg-slate-100 dark:bg-slate-900 border-slate-200 dark:border-slate-800 text-accent-teal'
                          : 'bg-navy-50/80 dark:bg-accent-teal/10 border-navy-100 dark:border-accent-teal/20 text-accent-blue dark:text-accent-teal'
                      }`}
                    >
                      {isBot ? <Bot className="w-3.5 h-3.5" /> : <User className="w-3.5 h-3.5" />}
                    </div>
                    <div
                      className={`p-3 rounded-2xl text-xs leading-relaxed max-w-[78%] text-left whitespace-pre-line ${
                        isBot
                          ? 'bg-slate-100/60 dark:bg-slate-900/40 text-slate-800 dark:text-slate-200 rounded-tl-none border border-slate-200/50 dark:border-slate-800/20'
                          : 'bg-gradient-to-r from-navy-800 to-navy-950 dark:from-accent-teal dark:to-accent-tealHover text-white dark:text-navy-950 rounded-tr-none shadow-md font-semibold'
                      }`}
                    >
                      {msg.text}
                    </div>
                  </div>
                );
              })}

              {/* Typing Indicator */}
              {isTyping && (
                <div className="flex items-start space-x-2.5">
                  <div className="p-1.5 rounded-lg bg-slate-100 dark:bg-slate-900 border border-slate-200 dark:border-slate-800 text-accent-teal">
                    <Bot className="w-3.5 h-3.5" />
                  </div>
                  <div className="px-3.5 py-3 rounded-2xl bg-slate-100/60 dark:bg-slate-900/40 text-slate-400 rounded-tl-none border border-slate-200/50 dark:border-slate-800/20 flex items-center space-x-1">
                    <span className="w-1.5 h-1.5 rounded-full bg-slate-400 animate-bounce" style={{ animationDelay: '0ms' }}></span>
                    <span className="w-1.5 h-1.5 rounded-full bg-slate-400 animate-bounce" style={{ animationDelay: '150ms' }}></span>
                    <span className="w-1.5 h-1.5 rounded-full bg-slate-400 animate-bounce" style={{ animationDelay: '300ms' }}></span>
                  </div>
                </div>
              )}
              <div ref={messagesEndRef} />
            </div>

            {/* Quick shortcuts suggestions */}
            <div className="px-4 py-2 border-t border-slate-100 dark:border-slate-800/40 bg-slate-50/40 dark:bg-slate-950/20">
              <span className="block text-[10px] text-slate-400 font-bold uppercase tracking-wider mb-2 text-left">
                Suggested questions:
              </span>
              <div className="flex flex-wrap gap-1.5 overflow-x-auto pb-1 max-h-[85px] scrollbar-none">
                {QUICK_QUESTIONS.map((question, idx) => (
                  <button
                    key={idx}
                    onClick={() => handleSendMessage(question)}
                    className="text-[10px] text-slate-600 dark:text-slate-350 bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 px-2.5 py-1.5 rounded-lg hover:border-accent-teal dark:hover:border-accent-teal hover:bg-slate-50 dark:hover:bg-slate-900/80 transition-all font-medium whitespace-nowrap"
                  >
                    {question}
                  </button>
                ))}
              </div>
            </div>

            {/* Text input form */}
            <form
              onSubmit={(e) => {
                e.preventDefault();
                handleSendMessage(inputValue);
              }}
              className="p-3 bg-white dark:bg-darkBg-secondary border-t border-slate-200/50 dark:border-slate-800/40 flex items-center space-x-2"
            >
              <input
                type="text"
                value={inputValue}
                onChange={(e) => setInputValue(e.target.value)}
                placeholder="Ask about internships, Agri Chatbot, core skills..."
                className="flex-1 bg-slate-100 dark:bg-slate-900 border border-slate-200/50 dark:border-slate-800 px-3.5 py-2.5 rounded-xl text-xs text-slate-800 dark:text-white placeholder-slate-400 dark:placeholder-slate-500 focus:outline-none focus:ring-1 focus:ring-accent-teal"
              />
              <button
                type="submit"
                className="p-2.5 rounded-xl bg-gradient-to-r from-navy-800 to-navy-950 dark:from-accent-teal dark:to-accent-tealHover text-white dark:text-navy-950 hover:shadow-md transition-shadow"
              >
                <Send className="w-3.5 h-3.5" />
              </button>
            </form>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
};

export default AIChatbot;
